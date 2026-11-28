import { useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Github } from "lucide-react";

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
  { name: "FlowSpace", description: "AI-powered project management and real-time team collaboration.", stack: "MERN · Socket.IO · OpenAI", href: "https://flowspace-frontend.onrender.com/", github: "https://github.com/rutwiksakpal/flowspace", image: flowspace, categories: ["applications"] },
  { name: "Axiom", description: "AI-powered marketing intelligence, dashboards and application workflows.", stack: "React · Node.js · AI", href: "https://www.axiomglobal.app/", github: "https://github.com/hemmeisheriads-oss/fusion-marketing-pilot-a4e45aa4", categories: ["applications"] },
  { name: "FINNEST", description: "A home-buying guidance platform with buyer journeys and an admin console.", stack: "React · Supabase · PostgreSQL", href: "https://finnest-tau.vercel.app/", github: "https://github.com/rutwik-ui/FINNEST", categories: ["applications"] },
  { name: "Qoffah", description: "A Shopify ecommerce storefront.", stack: "Shopify · Ecommerce", href: "https://www.qoffah.com/", image: qoffah, categories: ["ecommerce"] },
  { name: "BigSmall", description: "An ecommerce experience built on Shopify.", stack: "Shopify · Ecommerce", href: "https://www.bigsmall.in/", image: bigsmall, categories: ["ecommerce"] },
  { name: "Syvera Digital", description: "A multi-page digital agency website.", stack: "WordPress · Multi-page", href: "https://syveradigital.com/", image: syvera, categories: ["websites"] },
  { name: "ShopNest", description: "A MERN storefront with cart, checkout and admin tools.", stack: "MERN · Stripe", href: "https://shopnest-lake.vercel.app/", github: "https://github.com/rutwiksakpal/shopnest", categories: ["ecommerce", "applications"] },
  { name: "Shortlist", description: "A browser-based resume studio with ATS scoring and PDF exports.", stack: "TypeScript · Browser app", href: "https://shortlist-eosin-seven.vercel.app/", github: "https://github.com/rutwiksakpal/shortlist", categories: ["applications"] },
  { name: "TrailHire", description: "A job portal connecting candidates and recruiters.", stack: "MERN · Cloudinary", href: "https://trialhire.vercel.app/", github: "https://github.com/rutwiksakpal/Trialhire", categories: ["applications"] },
  { name: "Art of Healing", description: "A Shopify ecommerce website.", stack: "Shopify · Ecommerce", href: "https://artofhealing.co.in/", image: artOfHealing, categories: ["ecommerce"] },
  { name: "BVG Life Sciences", description: "A Shopify ecommerce website.", stack: "Shopify · Ecommerce", href: "https://bvglife.com/", image: bvg, categories: ["ecommerce"] },
  { name: "Belvoir", description: "An advanced WordPress website with a web app and landing pages.", stack: "WordPress · Web app", href: "https://www.belvoir.co.uk/", image: belvoir, categories: ["websites", "applications"] },
  { name: "Miles Expedition", description: "A multi-page travel website built with React.", stack: "React · Multi-page", href: "https://milesexpedition.com/", image: miles, categories: ["websites"] },
  { name: "Sutra Spa", description: "A multi-page wellness website built with React.", stack: "React · Multi-page", href: "https://sutraspathane.in/", image: sutra, categories: ["websites"] },
  { name: "Looking Good Furniture", description: "A furniture ecommerce website built with the MERN stack.", stack: "MERN · Ecommerce", href: "https://www.lookinggoodfurniture.com/", image: lookingGood, categories: ["ecommerce", "applications"] },
  { name: "Kalki Fashion", description: "A Shopify fashion ecommerce website.", stack: "Shopify · Ecommerce", href: "https://in.kalkifashion.com/", image: kalki, categories: ["ecommerce"] },
  { name: "Art of Living", description: "A WordPress website with multiple landing pages.", stack: "WordPress · Multi-page", href: "https://www.artofliving.org/", image: artOfLiving, categories: ["websites"] },
  { name: "Instyle Town", description: "A fashion ecommerce website built on Shopify.", stack: "Shopify · Ecommerce", href: "https://instylettown.com/", image: instyle, categories: ["ecommerce"] },
  { name: "Arthyx", description: "A multi-page website built with WordPress.", stack: "WordPress · Multi-page", href: "http://arthyx.in", categories: ["websites"] },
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
  const filtered = filter === "all" ? projects : projects.filter((project) => project.categories.includes(filter));
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="work" className="py-14 md:py-20 relative">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="label-eyebrow mb-4"><span className="text-accent">03</span> · Selected Work</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold max-w-2xl leading-[1.05] tracking-tight">
              Ideas made <span className="gradient-text">real on the web.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-[15px] leading-relaxed">
            From thoughtful storefronts to useful applications, explore a selection of projects across platforms and industries.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" aria-label="Filter projects by category">
          {filters.map((item) => (
            <button key={item.id} type="button" aria-pressed={filter === item.id}
              onClick={() => { setFilter(item.id); setShowAll(false); }}
              className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${filter === item.id ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:text-foreground hover:border-accent"}`}>
              {item.label} <span className="ml-1 opacity-60 text-xs">{item.id === "all" ? projects.length : projects.filter((project) => project.categories.includes(item.id as Category)).length}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">Showing {visible.length} of {filtered.length} projects</p>
        <div id="project-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {visible.map((project, index) => (
            <article key={project.name} className="bento group flex flex-col overflow-hidden p-0">
              <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} website`} className="relative block aspect-[16/10] overflow-hidden bg-surface-2">
                {project.image ? <img src={project.image} alt={`${project.name} website preview`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" /> : (
                  <div className="project-placeholder h-full w-full p-7 flex flex-col justify-between">
                    <span className="font-mono text-xs uppercase tracking-[.2em] opacity-65">Independent project / {String(index + 1).padStart(2, "0")}</span>
                    <div><span className="block text-xs uppercase tracking-[.2em] opacity-65 mb-3">{project.stack}</span><span className="font-display text-4xl font-semibold tracking-tight">{project.name}<span className="text-accent">.</span></span></div>
                  </div>
                )}
                <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/80 backdrop-blur-md text-foreground"><ArrowUpRight className="h-4 w-4" /></span>
              </a>
              <div className="flex flex-col flex-1 p-5 md:p-6">
                <span className="text-[11px] uppercase tracking-[.15em] font-mono text-accent">{project.stack}</span>
                <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight mt-3">{project.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2 flex-1">{project.description}</p>
                <div className="mt-5 pt-4 hairline flex items-center gap-5 text-sm font-medium">
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline inline-flex items-center gap-1">Live site <ArrowUpRight className="h-4 w-4" /></a>
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"><Github className="h-4 w-4" /> GitHub</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
        {filtered.length > 6 && <div className="mt-9 flex flex-col items-center gap-3">
          <button type="button" onClick={() => setShowAll(!showAll)} aria-expanded={showAll} aria-controls="project-grid" className="btn-ghost">
            {showAll ? <>View less <ArrowUp className="h-4 w-4" /></> : <>View more projects <ArrowDown className="h-4 w-4" /></>}
          </button>
          <span className="text-xs text-muted-foreground">Showing {visible.length} of {filtered.length} projects</span>
        </div>}
      </div>
    </section>
  );
}
