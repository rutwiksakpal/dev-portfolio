const roles = [
  { role: "Web Developer", company: "Paarami Digital", date: "Jan 2026 — Present", body: "Building ecommerce sites, business websites and full-stack applications, from requirements and UI implementation to deployment, SEO and ongoing maintenance." },
  { role: "Content Author · Contract", company: "Q1 Technologies", date: "Oct 2025 — Dec 2026", body: "Managed CMS content authoring, formatting and publishing within structured client workflows." },
  { role: "Web Developer", company: "Tasks Expert Virtual Employee Service", date: "Feb 2024 — Sep 2025", body: "Developed and managed websites, integrations and SEO improvements; coordinated a four-person team and communicated with clients throughout delivery." },
];

export function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20">
      <div className="container-editorial">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label-eyebrow mb-4"><span className="text-accent">05</span> · Experience</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold leading-[1.05]">The journey <span className="gradient-text">so far.</span></h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">A blend of hands-on development, client collaboration and continuous learning.</p>
          </div>
          <div className="lg:col-span-8">
            <div className="space-y-4">
              {roles.map((role) => <article key={role.company} className="bento p-6 md:p-7">
                <div className="flex flex-wrap justify-between gap-2"><p className="text-xs font-mono uppercase tracking-wider text-accent">{role.company}</p><p className="text-xs text-muted-foreground">{role.date} · Mumbai</p></div>
                <h3 className="mt-3 text-xl font-semibold">{role.role}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{role.body}</p>
              </article>)}
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              <div className="bento p-6"><p className="label-eyebrow mb-3">Education</p><p className="font-semibold">B.E. in Computer Engineering</p><p className="text-sm text-muted-foreground mt-1">Gharda Institute of Technology · 2020–2023</p><p className="text-sm text-muted-foreground mt-3">Diploma in Computer Engineering · Dr. Babasaheb Ambedkar Technological University</p><p className="text-sm text-muted-foreground mt-3">SSC · Navjeevan Vidyamandir, Talashet</p></div>
              <div className="bento p-6"><p className="label-eyebrow mb-3">Certifications</p><ul className="text-sm text-muted-foreground space-y-2"><li>Full-Stack Web Development Bootcamp · Udemy</li><li>Web & Mobile Designer: UI/UX · Udemy</li><li>AI-First Software Engineering · Airtribe</li></ul><p className="label-eyebrow mt-5 mb-2">Languages</p><p className="text-sm text-muted-foreground">English · Hindi · Marathi</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
