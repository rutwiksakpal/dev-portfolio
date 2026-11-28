import { useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

import qoffah from "@/assets/projects/qoffah.png";
import bigsmall from "@/assets/projects/bigsmall.png";
import artOfHealing from "@/assets/projects/art-of-healing.png";
import bvg from "@/assets/projects/bvg-life-sciences.png";
import syvera from "@/assets/projects/syvera-digital.png";
import belvoir from "@/assets/projects/belvoir.png";
import flowspace from "@/assets/projects/flowspace.png";
import miles from "@/assets/projects/miles-expedition.png";
import sutra from "@/assets/projects/sutra-spa.png";
import lookingGood from "@/assets/projects/looking-good-furniture.png";
import kalki from "@/assets/projects/kalki-fashion.png";
import artOfLiving from "@/assets/projects/art-of-living.png";
import instyle from "@/assets/projects/instyle-town.png";

type Category = "websites" | "ecommerce" | "applications";
type Project = {
  name: string;
  description: string;
  stack: string;
  href: string;
  github?: string;
  image?: string;
  categories: Category[];
};

const projects: Project[] = [
  {
    name: "FlowSpace",
    description: "AI-powered project management and real-time team collaboration.",
    stack: "MERN · Socket.IO · OpenAI",
    href: "https://flowspace-frontend.onrender.com/",
    github: "https://github.com/rutwiksakpal/flowspace",
    image: flowspace,
    categories: ["applications"],
  },
  {
    name: "Axiom",
    description: "AI-powered marketing intelligence, dashboards and application workflows.",
    stack: "React · Node.js · AI",
    href: "https://www.axiomglobal.app/",
    github: "https://github.com/hemmeisheriads-oss/fusion-marketing-pilot-a4e45aa4",
    categories: ["applications"],
  },
  {
    name: "FINNEST",
    description: "A home-buying guidance platform with buyer journeys and an admin console.",
    stack: "React · Supabase · PostgreSQL",
    href: "https://finnest-tau.vercel.app/",
    github: "https://github.com/rutwik-ui/FINNEST",
    categories: ["applications"],
  },
  {
    name: "Qoffah",
    description: "A Shopify ecommerce storefront.",
    stack: "Shopify · Ecommerce",
    href: "https://www.qoffah.com/",
    image: qoffah,
    categories: ["ecommerce"],
  },
  {
    name: "BigSmall",
    description: "An ecommerce experience built on Shopify.",
    stack: "Shopify · Ecommerce",
    href: "https://www.bigsmall.in/",
    image: bigsmall,
    categories: ["ecommerce"],
  },
  {
    name: "Syvera Digital",
    description: "A multi-page digital agency website.",
    stack: "WordPress · Multi-page",
    href: "https://syveradigital.com/",
    image: syvera,
    categories: ["websites"],
  },
  {
    name: "ShopNest",
    description: "A MERN storefront with cart, checkout and admin tools.",
    stack: "MERN · Stripe",
    href: "https://shopnest-lake.vercel.app/",
    github: "https://github.com/rutwiksakpal/shopnest",
    categories: ["ecommerce", "applications"],
  },
  {
    name: "Shortlist",
    description: "A browser-based resume studio with ATS scoring and PDF exports.",
    stack: "TypeScript · Browser app",
    href: "https://shortlist-eosin-seven.vercel.app/",
    github: "https://github.com/rutwiksakpal/shortlist",
    categories: ["applications"],
  },
  {
    name: "TrailHire",
    description: "A job portal connecting candidates and recruiters.",
    stack: "MERN · Cloudinary",
    href: "https://trialhire.vercel.app/",
    github: "https://github.com/rutwiksakpal/Trialhire",
    categories: ["applications"],
  },
  {
    name: "Art of Healing",
    description: "A Shopify ecommerce website.",
    stack: "Shopify · Ecommerce",
    href: "https://artofhealing.co.in/",
    image: artOfHealing,
    categories: ["ecommerce"],
  },
  {
    name: "BVG Life Sciences",
    description: "A Shopify ecommerce website.",
    stack: "Shopify · Ecommerce",
    href: "https://bvglife.com/",
    image: bvg,
    categories: ["ecommerce"],
  },
  {
    name: "Belvoir",
    description: "An advanced WordPress website with a web app and landing pages.",
    stack: "WordPress · Web app",
    href: "https://www.belvoir.co.uk/",
    image: belvoir,
    categories: ["websites", "applications"],
  },
  {
    name: "Miles Expedition",
    description: "A multi-page travel website built with React.",
    stack: "React · Multi-page",
    href: "https://milesexpedition.com/",
    image: miles,
    categories: ["websites"],
  },
  {
    name: "Sutra Spa",
    description: "A multi-page wellness website built with React.",
    stack: "React · Multi-page",
    href: "https://sutraspathane.in/",
    image: sutra,
    categories: ["websites"],
  },
  {
    name: "Looking Good Furniture",
    description: "A furniture ecommerce website built with the MERN stack.",
    stack: "MERN · Ecommerce",
    href: "https://www.lookinggoodfurniture.com/",
    image: lookingGood,
    categories: ["ecommerce", "applications"],
  },
  {
    name: "Kalki Fashion",
    description: "A Shopify fashion ecommerce website.",
    stack: "Shopify · Ecommerce",
    href: "https://in.kalkifashion.com/",
    image: kalki,
    categories: ["ecommerce"],
  },
  {
    name: "Art of Living",
    description: "A WordPress website with multiple landing pages.",
    stack: "WordPress · Multi-page",
    href: "https://www.artofliving.org/",
    image: artOfLiving,
    categories: ["websites"],
  },
  {
    name: "Instyle Town",
    description: "A fashion ecommerce website built on Shopify.",
    stack: "Shopify · Ecommerce",
    href: "https://instylettown.com/",
    image: instyle,
    categories: ["ecommerce"],
  },
  {
    name: "Arthyx",
    description: "A multi-page website built with WordPress.",
    stack: "WordPress · Multi-page",
    href: "http://arthyx.in",
    categories: ["websites"],
  },
];

const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "websites", label: "Multi-page websites" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "applications", label: "Web applications" },
];

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [showAll, setShowAll] = useState(false);
  // Cards from this index onward play a gentle entrance when the list changes.
  const [enterFrom, setEnterFrom] = useState<number | null>(null);
  const filtered =
    filter === "all" ? projects : projects.filter((project) => project.categories.includes(filter));
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="work" className="page-section">
      <div className="container-editorial">
        <div className="section-intro" data-reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="A selection of things I've helped bring to life."
          />
          <p>
            From thoughtful storefronts to useful applications, explore projects across platforms
            and industries.
          </p>
        </div>
        <div className="project-filter" aria-label="Filter projects by category">
          {filters.map((item) => {
            const count =
              item.id === "all"
                ? projects.length
                : projects.filter((project) => project.categories.includes(item.id as Category))
                    .length;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => {
                  setFilter(item.id);
                  setShowAll(false);
                  setEnterFrom(0);
                }}
              >
                {item.label}
                <span>{String(count).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {filtered.length} projects
        </p>
        <div id="project-grid" className="project-grid" data-reveal="group">
          {visible.map((project, index) => (
            <article
              key={`${filter}-${project.name}`}
              className={`project-card${enterFrom !== null && index >= enterFrom ? " card-enter" : ""}`}
              data-reveal-item
              style={{ "--reveal-delay": `${(index % 6) * 70}ms` } as CSSProperties}
            >
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name} website`}
                className="project-image"
              >
                {project.image ? (
                  <img src={project.image} alt={`${project.name} website preview`} loading="lazy" />
                ) : (
                  <div className="project-placeholder">
                    <span>Project / {String(index + 1).padStart(2, "0")}</span>
                    <strong>
                      {project.name}
                      <i>.</i>
                    </strong>
                    <small>{project.stack}</small>
                  </div>
                )}
                <span className="project-image-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <div className="project-info">
                <p className="project-stack">{project.stack}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  <a href={project.href} target="_blank" rel="noopener noreferrer">
                    Live site <ArrowUpRight size={16} />
                  </a>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github size={16} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        {filtered.length > 6 && (
          <div className="project-more">
            <button
              type="button"
              onClick={() => {
                setShowAll(!showAll);
                setEnterFrom(showAll ? null : 6);
              }}
              aria-expanded={showAll}
              aria-controls="project-grid"
              className="btn-secondary"
            >
              {showAll ? (
                <>
                  View less <ArrowUp size={17} />
                </>
              ) : (
                <>
                  View more projects <ArrowDown size={17} />
                </>
              )}
            </button>
            <span>
              Showing {visible.length} of {filtered.length} projects
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
