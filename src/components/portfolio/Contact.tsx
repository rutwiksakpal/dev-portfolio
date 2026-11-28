import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Linkedin, Github, ArrowUpRight, Loader2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const RECIPIENT = "work@codewithrutwik.space";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT}`;
export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: `${String(data.get("firstName") ?? "").trim()} ${String(data.get("lastName") ?? "").trim()}`.trim(),
      email: String(data.get("email") ?? ""),
      type: String(data.get("type") ?? ""),
      budget: String(data.get("budget") ?? ""),
      message: String(data.get("message") ?? ""),
      _subject: `New portfolio inquiry — ${String(data.get("type") ?? "Project")}`,
      _template: "table",
      _captcha: "false",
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
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }
  return (
    <section id="contact" className="page-section contact-section">
      <div className="container-editorial contact-layout" data-reveal>
        <div>
          <SectionHeading
            eyebrow="Let's connect"
            title="Have something in mind? Let's make it happen."
            description="Whether it's a new project, an opportunity, or just a good idea, I'd love to hear about it."
          />
          <div className="contact-details">
            {[
              {
                Icon: Mail,
                label: "Email me",
                value: "work@codewithrutwik.space",
                href: "mailto:work@codewithrutwik.space",
              },
              {
                Icon: MessageCircle,
                label: "Say hello",
                value: "WhatsApp",
                href: "https://wa.me/919637782385",
              },
              {
                Icon: Linkedin,
                label: "Connect",
                value: "LinkedIn",
                href: "https://www.linkedin.com/in/rutwiksakpal-dev/",
              },
              {
                Icon: Github,
                label: "Explore my code",
                value: "GitHub",
                href: "https://github.com/rutwiksakpal",
              },
            ].map(({ Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <span className="contact-icon">
                  <Icon size={18} />
                </span>
                <span>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </span>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-form" aria-busy={status === "sending"}>
          <div className="form-intro">
            <span>Start a conversation</span>
            <p>Tell me a little about what you're looking for.</p>
          </div>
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
              rows={5}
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
              : status === "sent"
                ? "Thanks! Your message was sent. I'll reply as soon as I can."
                : status === "error"
                  ? `Couldn't send: ${errorMsg} Please email ${RECIPIENT} directly.`
                  : "I'll get back to you as soon as I can."}
          </p>
        </form>
      </div>
    </section>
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
