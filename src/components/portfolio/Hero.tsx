import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative pt-24 md:pt-32 pb-14 md:pb-20 overflow-hidden">
      <div aria-hidden className="aurora -z-10" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35] grid-dots"
        style={{ maskImage: "radial-gradient(ellipse 60% 50% at 50% 40%, black, transparent 75%)" }}
      />

      <div className="container-editorial">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 backdrop-blur-md pl-2 pr-4 py-1.5 mb-8">
            <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-accent/15">
              <span className="h-2 w-2 rounded-full bg-accent pulse-dot" />
            </span>
            <span className="text-xs text-muted-foreground">
              Available for new roles & freelance projects
            </span>
          </div>

          <h1 className="font-display text-[2.5rem] sm:text-6xl md:text-7xl leading-[1.02] tracking-tight font-semibold">
            Building digital experiences that{" "}
            <span className="gradient-text">actually ship.</span>
          </h1>

          <p className="mt-7 md:mt-8 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            I'm Rutwik, a Software Development Engineer specializing in modern web apps,
            eCommerce, and CMS-based products. I design, build, and optimize things
            end to end, from architecture to launch.
          </p>

          <div className="mt-9 md:mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Start a conversation <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <a href="#work" className="btn-ghost">
              <Sparkles className="h-4 w-4" strokeWidth={1.75} /> View selected work
            </a>
          </div>
        </div>

        <dl className="mt-20 md:mt-28 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {[
            { k: "5+ yrs", v: "Building web, eCommerce & CMS-based products" },
            { k: "25+", v: "Projects delivered end to end" },
            { k: "Full-stack", v: "Requirement to deploy & post-launch" },
          ].map((s) => (
            <div key={s.k} className="bento p-6 md:p-7">
              <dt className="font-display text-4xl md:text-5xl font-semibold tracking-tight">
                {s.k}
              </dt>
              <dd className="mt-3 text-sm text-muted-foreground max-w-xs leading-relaxed">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
