import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
const steps = [
  {
    n: "01",
    title: "Discover",
    body: "Understand the problem, goals, and what success looks like for the product.",
  },
  {
    n: "02",
    title: "Plan",
    body: "Requirement gathering, architecture, and UI/UX planning before writing code.",
  },
  {
    n: "03",
    title: "Build",
    body: "Full-stack, WordPress, or Shopify development, tested across devices and browsers.",
  },
  {
    n: "04",
    title: "Optimize",
    body: "Deployment, performance tuning, SEO fundamentals, and post-launch iteration.",
  },
];
export function Process() {
  return (
    <section id="process" className="page-section">
      <div className="container-editorial process-layout" data-reveal>
        <SectionHeading
          eyebrow="How I work"
          title="A clear process, from idea to impact."
          description="A practical, collaborative approach for getting the details right at every step."
        />
        <div className="process-list">
          {steps.map((step) => (
            <article key={step.n}>
              <CheckCircle2 size={20} />
              <div>
                <span>Step {step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
