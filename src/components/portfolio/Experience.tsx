import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
const roles = [
  {
    role: "Web Developer",
    company: "Paarami Digital",
    date: "Jan 2026 — Present",
    body: "Building ecommerce sites, business websites and full-stack applications, from requirements and UI implementation to deployment, SEO and ongoing maintenance.",
  },
  {
    role: "Content Author · Contract",
    company: "Q1 Technologies",
    date: "Oct 2025 — Dec 2026",
    body: "Managed CMS content authoring, formatting and publishing within structured client workflows.",
  },
  {
    role: "Web Developer",
    company: "Tasks Expert Virtual Employee Service",
    date: "Feb 2024 — Sep 2025",
    body: "Developed and managed websites, integrations and SEO improvements; coordinated a four-person team and communicated with clients throughout delivery.",
  },
  {
    role: "Freelance Web & Software Application Developer",
    company: "Self-employed",
    date: "2020 — 2024",
    body: "Built and maintained websites and web applications for freelance clients, handling everything from requirements and UI implementation to deployment, SEO and ongoing support — the foundation of my 5+ years of hands-on development experience.",
  },
];
export function Experience() {
  return (
    <section id="experience" className="page-section">
      <div className="container-editorial">
        <div className="section-intro" data-reveal>
          <SectionHeading eyebrow="Experience" title="The journey so far." />
          <p>A blend of hands-on development, client collaboration and continuous learning.</p>
        </div>
        <div className="experience-layout" data-reveal>
          <div className="experience-list">
            {roles.map((role) => (
              <article className="experience-item" key={role.company}>
                <div className="experience-top">
                  <span>{role.date}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
                <h3>{role.role}</h3>
                <p className="experience-company">{role.company} · Mumbai</p>
                <p>{role.body}</p>
              </article>
            ))}
          </div>
          <aside className="education-card">
            <span className="aside-label">
              Always learning <span>✳</span>
            </span>
            <h3>Education & beyond.</h3>
            <div className="education-item">
              <small>Education</small>
              <strong>B.E. in Computer Engineering</strong>
              <p>Gharda Institute of Technology · 2020–2023</p>
              <p>
                Diploma in Computer Engineering · Dr. Babasaheb Ambedkar Technological University
              </p>
              <p>SSC · Navjeevan Vidyamandir, Talashet</p>
            </div>
            <div className="education-item">
              <small>Certifications</small>
              <p>Full-Stack Web Development Bootcamp · Udemy</p>
              <p>Web & Mobile Designer: UI/UX · Udemy</p>
              <p>AI-First Software Engineering · Airtribe</p>
            </div>
            <div className="education-item">
              <small>Languages</small>
              <p>English · Hindi · Marathi</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
