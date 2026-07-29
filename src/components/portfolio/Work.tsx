import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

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

type Project = {
  name: string;
  tag: string;
  href: string;
  domain: string;
  image: string;
};

const projects: Project[] = [
  { name: "Qoffah", tag: "Shopify · Development & SEO", href: "https://www.qoffah.com", domain: "qoffah.com", image: qoffah },
  { name: "BigSmall", tag: "Shopify · Custom Build & SEO", href: "https://www.bigsmall.in", domain: "bigsmall.in", image: bigsmall },
  { name: "Art of Healing", tag: "Shopify · Build, SEO & GMB", href: "https://artofhealing.co.in", domain: "artofhealing.co.in", image: artOfHealing },
  { name: "BVG Life Sciences", tag: "Shopify · Custom Liquid & SEO", href: "https://bvglife.com", domain: "bvglife.com", image: bvg },
  { name: "Syvera Digital", tag: "WordPress · Custom Website", href: "https://syveradigital.com", domain: "syveradigital.com", image: syvera },
  { name: "Belvoir Stoke-on-Trent", tag: "Full-Stack · WordPress + AI", href: "https://www.belvoir.co.uk/", domain: "belvoir.co.uk", image: belvoir },
  { name: "Flowspace", tag: "Full-Stack · SaaS Platform", href: "https://flowspace-frontend.onrender.com/", domain: "flowspace-frontend.onrender.com", image: flowspace },
  { name: "Miles Expedition", tag: "WordPress · Travel & Booking", href: "https://milesexpedition.com/", domain: "milesexpedition.com", image: miles },
  { name: "Sutra Luxury Spa", tag: "WordPress · Wellness Brand", href: "https://sutraspathane.in/", domain: "sutraspathane.in", image: sutra },
  { name: "Looking Good Furniture", tag: "Shopify · Furniture eCommerce", href: "https://www.lookinggoodfurniture.com/", domain: "lookinggoodfurniture.com", image: lookingGood },
  { name: "Kalki Fashion", tag: "Shopify Plus · Fashion & Couture", href: "https://in.kalkifashion.com/", domain: "kalkifashion.com", image: kalki },
  { name: "Art of Living", tag: "WordPress · Global Non-Profit", href: "https://www.artofliving.org/", domain: "artofliving.org", image: artOfLiving },
  { name: "Instyle Town", tag: "Shopify · Fashion & Lifestyle", href: "https://instylettown.com/", domain: "instylettown.com", image: instyle },
];

export function Work() {
  const [showAll, setShowAll] = useState(false);
  const MOBILE_INITIAL = 3;
  return (
    <section id="work" className="py-14 md:py-20 relative">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, color-mix(in oklab, var(--accent) 12%, transparent), transparent 70%)",
        }}
      />
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="label-eyebrow mb-4">
              <span className="text-accent">03</span> · Selected Work
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold max-w-2xl leading-[1.05] tracking-tight">
              Live storefronts, business sites, and{" "}
              <span className="gradient-text">custom builds</span>.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-[15px] leading-relaxed">
            Every link below is live in production. A selection from the 25+ projects I've
            delivered end to end.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {projects.map((p, i) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`bento group flex flex-col overflow-hidden p-0 ${
                !showAll && i >= MOBILE_INITIAL ? "hidden sm:flex" : "flex"
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                <img
                  src={p.image}
                  alt={`${p.name} website preview`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 40%, color-mix(in oklab, var(--background) 85%, transparent))",
                  }}
                />
                <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/70 backdrop-blur-md text-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
              <div className="flex flex-col gap-3 p-5 md:p-6">
                <span className="tag w-fit">{p.tag}</span>
                <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight">
                  {p.name}
                </h3>
                <div className="mt-1 pt-4 hairline flex items-center justify-between">
                  <span className="text-xs text-muted-foreground truncate">{p.domain}</span>
                  <span className="text-xs text-accent link-underline">Visit site →</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {projects.length > MOBILE_INITIAL && (
          <div className="mt-8 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="btn-ghost"
            >
              {showAll ? "Show less" : `View more (${projects.length - MOBILE_INITIAL})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
