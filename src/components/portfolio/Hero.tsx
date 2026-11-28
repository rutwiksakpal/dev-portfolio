import { ArrowUpRight, PlusCircle } from "lucide-react";

const technologies = [
  [
    "React",
    "WordPress",
    "Shopify",
    "Node.js",
    "MongoDB",
    "React",
    "WordPress",
    "Shopify",
    "Node.js",
    "MongoDB",
  ],
  [
    "JavaScript",
    "PHP",
    "Express",
    "WooCommerce",
    "Tailwind CSS",
    "JavaScript",
    "PHP",
    "Express",
    "WooCommerce",
    "Tailwind CSS",
  ],
];

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container-editorial hero-content">
        <div className="availability">
          <span /> Available for roles & freelance projects
        </div>
        <p className="hero-kicker">
          Hello, I'm Rutwik <span>✳</span>
        </p>
        <h1>
          Thoughtful digital experiences, <span>built to work.</span>
        </h1>
        <p className="hero-description">
          I build websites, ecommerce stores, and web applications that turn ideas into useful
          digital experiences.
        </p>
        <a href="#work" className="btn-primary hero-button">
          Explore my work <ArrowUpRight size={18} />
        </a>
        <div className="hero-bottom">
          <span>
            <PlusCircle size={15} /> A developer's toolkit
          </span>
          <span>
            Based in Mumbai, India <span className="status-dot" />
          </span>
        </div>
      </div>
      <div className="marquee-wrap" aria-label="Technologies I work with">
        {technologies.map((row, index) => (
          <div className={`marquee-row ${index ? "reverse" : ""}`} key={row[0]}>
            <div className="marquee-track">
              {row.map((name, i) => (
                <span key={`${name}-${i}`} aria-hidden={i >= row.length / 2}>
                  {name}
                  <i>✳</i>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
