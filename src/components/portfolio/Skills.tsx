const groups = [
  { label: "CMS & ecommerce", items: ["WordPress", "Shopify", "WooCommerce", "Elementor", "ACF & CPT", "Shopify Liquid", "Theme & plugin development", "Wix"] },
  { label: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap", "jQuery", "Responsive design"] },
  { label: "Backend & integrations", items: ["Node.js", "Express.js", "PHP", "Laravel", "MySQL", "MongoDB", "REST APIs", "Authentication"] },
  { label: "SEO & performance", items: ["Technical SEO", "On-page SEO", "Rank Math", "Yoast SEO", "Google Search Console", "Analytics", "Core Web Vitals", "Schema markup"] },
  { label: "Deployment & management", items: ["Git & GitHub", "Hosting & cPanel", "Domain & DNS", "Website migration", "Maintenance", "Client communication", "Project planning"] },
  { label: "Design & AI tools", items: ["Figma to HTML", "Wireframing", "UI/UX coordination", "ChatGPT", "Claude", "OpenAI Codex", "Cursor AI", "Prompt engineering"] },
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
