import { ChevronDown } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
const questions = [
  {
    question: "What kind of projects do you work on?",
    answer:
      "I work on business websites, Shopify and WooCommerce stores, WordPress projects, and custom web applications. You can explore examples in the projects section.",
  },
  {
    question: "Can you help with an existing website?",
    answer:
      "Yes. My experience includes CMS customization, content and product updates, SEO, performance improvements, and ongoing maintenance.",
  },
  {
    question: "What does your development process look like?",
    answer:
      "I start by understanding the goals and requirements, then plan, build, test, and help with deployment and post-launch improvements.",
  },
  {
    question: "How can I get in touch?",
    answer:
      "Use the contact form below or reach out by email, LinkedIn, GitHub, or WhatsApp. Share a few details about your project or opportunity to start the conversation.",
  },
];
export function FAQ() {
  return (
    <section id="faq" className="page-section">
      <div className="container-editorial faq-layout" data-reveal>
        <SectionHeading
          eyebrow="A few answers"
          title="Questions, answered."
          description="A little more about how I work and how we can get started."
        />
        <div className="faq-list">
          {questions.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <ChevronDown size={19} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
