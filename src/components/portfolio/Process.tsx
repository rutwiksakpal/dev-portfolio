const steps = [
  { n: "01", title: "Discover", body: "Understand the problem, goals, and what success looks like for the product." },
  { n: "02", title: "Plan", body: "Requirement gathering, architecture, and UI/UX planning before writing code." },
  { n: "03", title: "Build", body: "Full-stack, WordPress, or Shopify development, tested across devices and browsers." },
  { n: "04", title: "Optimize", body: "Deployment, performance tuning, SEO fundamentals, and post-launch iteration." },
];

export function Process() {
  return (
    <section id="process" className="py-14 md:py-20">
      <div className="container-editorial">
        <div className="mb-14 max-w-2xl">
          <p className="label-eyebrow mb-4">
            <span className="text-accent">06</span> · How I Work
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.05]">
            A straightforward{" "}
            <span className="gradient-text">four-step process</span>, end to end.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {steps.map((s, idx) => (
            <div key={s.n} className="bento p-7 relative">
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-xs text-accent">{s.n}</span>
                {idx < steps.length - 1 && (
                  <span aria-hidden className="hidden lg:block h-px w-8 bg-border" />
                )}
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3 tracking-tight">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
