const groups = [
  {
    label: "eCommerce",
    items: [
      "Shopify (Liquid)",
      "Theme Development",
      "Storefront API",
      "Custom Sections & Apps",
      "WooCommerce",
      "Multi-Currency",
      "Cart & Checkout",
    ],
  },
  {
    label: "CMS & Platforms",
    items: ["WordPress", "Custom Theme & Plugin Dev", "Elementor", "Webflow", "Wix Studio", "Kajabi", "GoHighLevel"],
  },
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "ReactJS", "Tailwind CSS", "Bootstrap", "Responsive", "Accessibility"],
  },
  {
    label: "Backend & Integrations",
    items: ["PHP", "Node.js", "MySQL", "REST APIs", "Contact Form 7", "Payment Gateways", "Git & GitHub"],
  },
  {
    label: "SEO, CRO & Analytics",
    items: ["Technical SEO", "On-Page SEO", "Rank Math", "Google My Business", "CRO", "Core Web Vitals", "GA / Meta"],
  },
  {
    label: "UI/UX & Design",
    items: ["Figma", "Adobe XD", "Wireframing", "Prototyping", "Design Systems", "Usability Testing", "Hotjar / Clarity"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-14 md:py-20">
      <div className="container-editorial">
        <div className="mb-14 max-w-2xl">
          <p className="label-eyebrow mb-4">
            <span className="text-accent">04</span> · Skills & Tools
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.05]">
            The stack I use to{" "}
            <span className="gradient-text">build, ship, and improve.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {groups.map((g) => (
            <div key={g.label} className="bento p-7">
              <h3 className="label-eyebrow mb-5">{g.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="text-xs font-medium border border-border rounded-full px-3 py-1.5 bg-surface-2/40 hover:border-accent/60 hover:text-accent transition-colors"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
