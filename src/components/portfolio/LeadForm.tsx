import { useState, type FormEvent } from "react";
import { ArrowUpRight, Loader2, Mail } from "lucide-react";
import { markLeadSubmitted } from "@/lib/lead-storage";

export const LEAD_RECIPIENT = "work@codewithrutwik.space";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${LEAD_RECIPIENT}`;

/**
 * The single lead form used by both the contact section and the lead popup.
 * Submissions are emailed to the recipient via FormSubmit (same endpoint the
 * contact section has always used). Marketing attribution (UTM params,
 * referrer, page, form source) is included so paid-traffic leads can be traced.
 */
export function LeadForm({
  source,
  compact = false,
  onSuccess,
}: {
  /** Where the lead came from: "contact-section", "popup-auto", "popup-mobile-bar", … */
  source: string;
  compact?: boolean;
  onSuccess?: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fallbackHref, setFallbackHref] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name =
      `${String(data.get("firstName") ?? "").trim()} ${String(data.get("lastName") ?? "").trim()}`.trim();
    const email = String(data.get("email") ?? "");
    const type = String(data.get("type") ?? "");
    const budget = String(data.get("budget") ?? "");
    const message = String(data.get("message") ?? "");

    // Honeypot: bots fill hidden fields; humans never see it.
    if (String(data.get("_honey") ?? "")) return;

    const params = new URLSearchParams(window.location.search);
    const attribution: Record<string, string> = { source, page: window.location.href };
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      const value = params.get(key);
      if (value) attribution[key] = value;
    }
    if (document.referrer) attribution.referrer = document.referrer;

    const payload = {
      name,
      email,
      type,
      budget,
      message,
      ...attribution,
      _subject: `New portfolio lead — ${type || "Project"} (${source})`,
      _template: "table",
      _captcha: "false",
      _replyto: email,
    };

    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (json.success !== true && json.success !== "true")
        throw new Error("Submission was not accepted.");
      setStatus("sent");
      form.reset();
      markLeadSubmitted();
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
      // Never lose a lead: offer a pre-filled email as a fallback channel.
      const body = `Name: ${name}\nEmail: ${email}\nProject type: ${type}\nBudget: ${budget}\n\n${message}`;
      setFallbackHref(
        `mailto:${LEAD_RECIPIENT}?subject=${encodeURIComponent(`Project inquiry — ${type || "Project"}`)}&body=${encodeURIComponent(body)}`,
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <span className="form-success-icon" aria-hidden="true">
          <Mail size={22} />
        </span>
        <strong>Thanks! Your message was sent.</strong>
        <p>I'll get back to you as soon as I can.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`contact-form${compact ? " contact-form-compact" : ""}`}
      aria-busy={status === "sending"}
    >
      <div className="form-intro">
        <span>Start a conversation</span>
        <p>Tell me a little about what you're looking for.</p>
      </div>
      {/* Honeypot — hidden from people, tempting to bots. */}
      <input
        type="text"
        name="_honey"
        className="form-honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="name-fields">
        <Field
          label="First name"
          name="firstName"
          required
          placeholder="First name"
          autoComplete="given-name"
        />
        <Field
          label="Last name"
          name="lastName"
          required
          placeholder="Last name"
          autoComplete="family-name"
        />
      </div>
      <Field
        label="Email address"
        name="email"
        type="email"
        required
        placeholder="you@example.com"
        autoComplete="email"
      />
      <label className="form-field">
        <span>Project type</span>
        <select name="type" required defaultValue="">
          <option value="" disabled>
            Select a project type
          </option>
          <option>Shopify</option>
          <option>WordPress</option>
          <option>Full-Stack SaaS</option>
          <option>SEO</option>
          <option>UI/UX</option>
          <option>Other</option>
        </select>
      </label>
      <Field label="Budget (optional)" name="budget" placeholder="e.g. $1k – $3k" />
      <label className="form-field">
        <span>Message</span>
        <textarea
          name="message"
          rows={compact ? 3 : 5}
          required
          placeholder="Tell me about your project, timeline, and goals."
        />
      </label>
      <button type="submit" className="btn-primary form-submit" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            Sending <Loader2 size={17} className="spin" />
          </>
        ) : (
          <>
            Send message <ArrowUpRight size={17} />
          </>
        )}
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {status === "sending"
          ? "Sending your message…"
          : status === "error"
            ? `Couldn't send: ${errorMsg}`
            : "I'll get back to you as soon as I can."}
      </p>
      {status === "error" && fallbackHref && (
        <a className="form-fallback text-link" href={fallbackHref}>
          Email me directly instead <ArrowUpRight size={16} />
        </a>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
    </label>
  );
}
