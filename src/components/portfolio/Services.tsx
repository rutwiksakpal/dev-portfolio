import { Layers, ShoppingBag, Search, PenTool, Code2, Settings } from "lucide-react";

const services = [
  {
    Icon: Layers,
    title: "WordPress Development",
    body: "Custom themes and plugins, WooCommerce, Elementor and CMS customization for easy-to-manage websites.",
    span: "md:col-span-2",
  },
  {
    Icon: ShoppingBag,
    title: "Shopify Development",
    body: "Shopify theme customization, Liquid, product updates and storefront development for ecommerce brands.",
  },
  {
    Icon: Search,
    title: "SEO",
    body: "Technical and on-page SEO, Core Web Vitals, schema, Rank Math and website performance improvements.",
  },
  {
    Icon: PenTool,
    title: "UI/UX Design",
    body: "Wireframing, responsive UI development and collaboration with design teams to turn ideas into interfaces.",
    span: "md:col-span-2",
  },
  {
    Icon: Code2,
    title: "Full-Stack SaaS",
    body: "Web applications with React, Node, PHP, databases, REST APIs, authentication and third-party integrations.",
    span: "md:col-span-2",
  },
  {
    Icon: Settings,
    title: "Website Management",
    body: "Content updates, hosting, deployment, maintenance and ongoing improvements after launch.",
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
