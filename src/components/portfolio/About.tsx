import rutwikPhoto from "@/assets/rutwik.jpg";

export function About() {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-start">
          <div className="lg:col-span-4">
            <p className="label-eyebrow mb-6">
              <span className="text-accent">01</span> · About
            </p>

            <div className="relative bento p-4 md:p-5 max-w-sm">
              <span
                aria-hidden
                className="absolute -inset-3 rounded-[1.75rem] blur-2xl opacity-40 -z-10"
                style={{ background: "var(--gradient-primary)" }}
              />
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-surface-2">
                <img
                  src={rutwikPhoto}
                  alt="Rutwik Sakpal, Software Development Engineer"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-semibold">Rutwik Sakpal</p>
                  <p className="text-xs text-muted-foreground">Software Development Engineer</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot" />
                  Available
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.05] tracking-tight">
              A developer who thinks like a{" "}
              <span className="gradient-text">builder</span> and a strategist.
            </h2>
            <p className="mt-6 text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
              5+ years of hands-on software development combined with product and business
              thinking, so what ships is scalable and result oriented.
            </p>

            <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted-foreground max-w-2xl">
              <p>
                I'm a <span className="text-foreground">Software Development Engineer</span> with
                professional experience building modern web applications, business websites, and
                digital solutions. My expertise spans JavaScript, frontend development, full-stack
                concepts, WordPress, Shopify, and CMS-based application development.
              </p>
              <p>
                Over the course of my career I've delivered responsive websites, eCommerce
                platforms, landing pages, and custom business solutions while managing complete
                project lifecycles, from requirement gathering and solution planning to
                development, deployment, and post-launch optimization.
              </p>
              <p>
                Alongside development, I work as a{" "}
                <span className="text-foreground">Website Design & Digital Solutions Strategist</span>,
                helping teams define their digital presence through website architecture, UI/UX,
                performance optimization, SEO fundamentals, and technology-driven growth strategies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
