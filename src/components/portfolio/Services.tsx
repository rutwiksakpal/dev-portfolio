import type { CSSProperties } from "react";
import { ArrowUpRight, Code2, Layers, PenTool, Search, Settings, ShoppingBag } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    Icon: Layers,
    title: "WordPress development",
    body: "Custom themes and plugins, WooCommerce, Elementor and CMS customization for easy-to-manage websites.",
    number: "01",
  },
  {
    Icon: ShoppingBag,
    title: "Shopify development",
    body: "Shopify theme customization, Liquid, product updates and storefront development for ecommerce brands.",
    number: "02",
  },
  {
    Icon: Code2,
    title: "Web applications",
    body: "Applications with React, Node, PHP, databases, REST APIs, authentication and third-party integrations.",
    number: "03",
  },
  {
    Icon: PenTool,
    title: "UI & UX",
    body: "Wireframing, responsive UI development and collaboration with design teams to turn ideas into interfaces.",
    number: "04",
  },
  {
    Icon: Search,
    title: "SEO & performance",
    body: "Technical and on-page SEO, Core Web Vitals, schema and website performance improvements.",
    number: "05",
  },
  {
    Icon: Settings,
    title: "Website management",
    body: "Content updates, hosting, deployment, maintenance and ongoing improvements after launch.",
    number: "06",
  },
];
export function Services() {
  return (
    <section id="services" className="page-section">
      <div className="container-editorial">
        <div className="section-intro" data-reveal>
          <SectionHeading eyebrow="What I do" title="Good ideas deserve a great home on the web." />
          <p>
            From a first sketch to a polished launch, I help businesses and teams build their next
            digital experience.
          </p>
        </div>
        <div className="services-grid" data-reveal="group">
          {services.map(({ Icon, title, body, number }, index) => (
            <article
              className="service-card"
              key={title}
              data-reveal-item
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            >
              <div className="service-art" aria-hidden="true">
                <div className="art-window">
                  <span />
                  <span />
                  <span />
                  <div className="art-lines">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <span className="service-number">{number} / 06</span>
              </div>
              <div className="service-title">
                <span className="service-icon">
                  <Icon size={18} strokeWidth={1.6} />
                </span>
                <h3>{title}</h3>
              </div>
              <p>{body}</p>
              <ArrowUpRight className="service-arrow" size={20} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
