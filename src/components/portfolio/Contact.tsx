import { Mail, MessageCircle, Linkedin, Github, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { LeadForm } from "./LeadForm";

export function Contact() {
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
        <LeadForm source="contact-section" />
      </div>
    </section>
  );
}
