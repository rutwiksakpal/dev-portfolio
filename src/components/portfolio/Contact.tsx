import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Linkedin, Github, ArrowRight, Loader2 } from "lucide-react";

const RECIPIENT = "info@syveradigital.com";
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT}`;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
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
      const ok = json.success === true || json.success === "true";
      if (!ok) throw new Error("Submission was not accepted.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }


  return (
    <section id="contact" className="py-14 md:py-20 relative">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 100%, color-mix(in oklab, var(--accent) 15%, transparent), transparent 70%)",
        }}
      />
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 md:gap-16">
          <div className="lg:col-span-2">
            <p className="label-eyebrow mb-4">
              <span className="text-accent">07</span> · Contact
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.05]">
              Let's talk, role, project, or{" "}
              <span className="gradient-text">collaboration.</span>
            </h2>
            <p className="mt-5 text-[15px] text-muted-foreground leading-relaxed">
              Open to full-time roles, freelance projects, and interesting collaborations. Send a
              few details and I'll get back to you.
            </p>

            <ul className="mt-10 space-y-2">
              {[
                { Icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/919637782385" },
                { Icon: Mail, label: "rutwiksakpal858@gmail.com", href: "mailto:rutwiksakpal858@gmail.com" },
                { Icon: Linkedin, label: "linkedin.com/in/rutwiksakpal-dev", href: "https://www.linkedin.com/in/rutwiksakpal-dev/" },
                { Icon: Github, label: "github.com/rutwiksakpal", href: "https://github.com/rutwiksakpal" },
              ].map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-xl border border-transparent hover:border-border hover:bg-surface px-3 py-2.5 -mx-3 transition-colors text-sm"
                  >
                    <span className="inline-grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-2/60">
                      <Icon className="h-4 w-4 text-accent" strokeWidth={1.75} />
                    </span>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 bento p-7 md:p-9 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <div>
              <label className="label-eyebrow block mb-2">Project type</label>
              <select name="type" required className="input-field">
                <option>Shopify</option>
                <option>WordPress</option>
                <option>Full-Stack SaaS</option>
                <option>Mobile App</option>
                <option>SEO</option>
                <option>UI/UX</option>
                <option>Other</option>
              </select>
            </div>
            <Field label="Budget (optional)" name="budget" placeholder="e.g. $1k – $3k" />
            <div className="md:col-span-2">
              <label className="label-eyebrow block mb-2">Message</label>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell me about your project, timeline, and goals."
                className="input-field resize-none"
              />
            </div>
            <div className="md:col-span-2 flex items-center justify-between gap-4 flex-wrap pt-2">
              <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
                {status === "sending" && "Sending your message…"}
                {status === "sent" && "Thanks! Your message was sent. I'll reply as soon as I can."}
                {status === "error" && `Couldn't send: ${errorMsg} Please email ${RECIPIENT} directly.`}
                {status === "idle" && "I'll reply as soon as I can."}
              </p>
              <button type="submit" className="btn-primary" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>Sending <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} /></>
                ) : (
                  <>Send message <ArrowRight className="h-4 w-4" strokeWidth={2} /></>
                )}
              </button>
            </div>

          </form>
        </div>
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
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="label-eyebrow block mb-2">{label}</label>
      <input name={name} type={type} required={required} placeholder={placeholder} className="input-field" />
    </div>
  );
}
