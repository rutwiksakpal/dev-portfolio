import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import rutwikPhoto from "@/assets/rutwik.jpg";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="page-section">
      <div className="container-editorial about-layout" data-reveal>
        <div>
          <SectionHeading
            eyebrow="A little about me"
            title="A developer who thinks beyond the build."
            description="From the first conversation to the final launch, I bring the whole picture together."
          />
          <div className="about-copy">
            <p>
              I'm Rutwik Sakpal, a web developer based in Mumbai. I build modern applications,
              ecommerce platforms, and business websites with a focus on useful, intuitive
              experiences.
            </p>
            <p>
              My work spans client requirements, wireframing, development, deployment, SEO, and
              ongoing website management. I enjoy working closely with clients and teams to turn
              ideas into practical digital solutions.
            </p>
          </div>
          <div className="about-benefits">
            <span>
              <CheckCircle2 size={17} /> From idea to launch
            </span>
            <span>
              <CheckCircle2 size={17} /> Built for real people
            </span>
            <span>
              <CheckCircle2 size={17} /> Thoughtful ongoing support
            </span>
          </div>
          <a className="text-link" href="#experience">
            More about my experience <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="profile-card">
          <div className="profile-image">
            <img src={rutwikPhoto} alt="Rutwik Sakpal" loading="lazy" />
          </div>
          <div className="profile-meta">
            <div>
              <strong>Rutwik Sakpal</strong>
              <span>Web developer · Mumbai, India</span>
            </div>
            <span className="profile-status">
              <i /> Available
            </span>
          </div>
          <div className="profile-index">
            01 / About me <span>↗</span>
          </div>
        </div>
      </div>
    </section>
  );
}
