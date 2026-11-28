import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const groups = [
  {
    label: "CMS & ecommerce",
    items: [
      "WordPress",
      "Shopify",
      "WooCommerce",
      "Elementor",
      "ACF & CPT",
      "Shopify Liquid",
      "Theme & plugin development",
      "Wix",
    ],
  },
  {
    label: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
      "Responsive design",
    ],
  },
  {
    label: "Backend & integrations",
    items: [
      "Node.js",
      "Express.js",
      "PHP",
      "Laravel",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "Authentication",
    ],
  },
  {
    label: "SEO & performance",
    items: [
      "Technical SEO",
      "On-page SEO",
      "Rank Math",
      "Yoast SEO",
      "Google Search Console",
      "Analytics",
      "Core Web Vitals",
      "Schema markup",
    ],
  },
  {
    label: "Deployment & management",
    items: [
      "Git & GitHub",
      "Hosting & cPanel",
      "Domain & DNS",
      "Website migration",
      "Maintenance",
      "Client communication",
      "Project planning",
    ],
  },
  {
    label: "Design & AI tools",
    items: [
      "Figma to HTML",
      "Wireframing",
      "UI/UX coordination",
      "ChatGPT",
      "Claude",
      "OpenAI Codex",
      "Cursor AI",
      "Prompt engineering",
    ],
  },
];
const snippet = `const developer = {\n  name: "Rutwik Sakpal",\n  location: "Mumbai, India",\n  focus: ["web apps", "ecommerce", "CMS"],\n  approach: "build, ship, improve"\n};`;
export function Skills() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }
  return (
    <section id="skills" className="page-section">
      <div className="container-editorial">
        <div className="skills-layout" data-reveal>
          <div>
            <SectionHeading
              eyebrow="Skills & tools"
              title="The right tools for the right problem."
              description="A flexible toolkit for building, shipping, and improving digital products."
            />
            <div className="code-card">
              <div className="code-header">
                <span className="code-badge">JS</span>
                <span>developer.js</span>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? "Copied code" : "Copy code"}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
                  <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre>
                <code>
                  <span>
                    <i>01</i>
                    <b>const</b> developer = {"{"}
                  </span>
                  <span>
                    <i>02</i> <em>name</em>: <strong>"Rutwik Sakpal"</strong>,
                  </span>
                  <span>
                    <i>03</i> <em>location</em>: <strong>"Mumbai, India"</strong>,
                  </span>
                  <span>
                    <i>04</i> <em>focus</em>: [<strong>"web apps"</strong>,{" "}
                    <strong>"ecommerce"</strong>, <strong>"CMS"</strong>],
                  </span>
                  <span>
                    <i>05</i> <em>approach</em>: <strong>"build, ship, improve"</strong>
                  </span>
                  <span>
                    <i>06</i>
                    {"}"};
                  </span>
                </code>
              </pre>
            </div>
          </div>
          <div className="skills-list">
            {groups.map((group, index) => (
              <div className="skill-group" key={group.label}>
                <div>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{group.label}</h3>
                </div>
                <p>{group.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
