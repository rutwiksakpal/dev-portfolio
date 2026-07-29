import { Layers, ShoppingBag, Search, PenTool, Code2, Smartphone } from "lucide-react";

const services = [
  {
    Icon: Layers,
    title: "WordPress Development",
    body: "Custom themes and plugins, WooCommerce, Elementor, headless WordPress and CMS architecture built for scale and easy editing.",
    span: "md:col-span-2",
  },
  {
    Icon: ShoppingBag,
    title: "Shopify Development",
    body: "Custom Liquid themes, sections and apps, Storefront API, and product/collection/cart/checkout optimization for DTC brands.",
  },
  {
    Icon: Search,
    title: "SEO",
    body: "Technical and on-page SEO, Core Web Vitals, schema, Rank Math, Google My Business, and site architecture that ranks and converts.",
  },
  {
    Icon: PenTool,
    title: "UI/UX Design",
    body: "Wireframing and prototyping in Figma and Adobe XD, design systems, usability testing with Hotjar and Microsoft Clarity.",
    span: "md:col-span-2",
  },
  {
    Icon: Code2,
    title: "Full-Stack SaaS",
    body: "End-to-end SaaS builds with React, Node, PHP, MySQL/Postgres, REST APIs, auth, billing, and third-party integrations.",
    span: "md:col-span-2",
  },
  {
    Icon: Smartphone,
    title: "Mobile Apps",
    body: "Cross-platform mobile apps with a React-based stack, connected to your SaaS backend, APIs, and payment gateways.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-14 md:py-20">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="label-eyebrow mb-4">
              <span className="text-accent">02</span> · What I Do
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold max-w-2xl leading-[1.05]">
              Full-stack development across{" "}
              <span className="gradient-text">the modern web.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-[15px] leading-relaxed">
            The kind of work I take on, as a full-time engineer, a freelance developer, or a
            collaborator on your product team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {services.map(({ Icon, title, body, span }, i) => (
            <article
              key={title}
              className={`bento group p-7 md:p-8 flex flex-col ${span ?? ""}`}
            >
              <div className="flex items-start justify-between mb-10">
                <span className="inline-grid h-11 w-11 place-items-center rounded-xl border border-border bg-surface-2/60">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-semibold mb-3 tracking-tight">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
