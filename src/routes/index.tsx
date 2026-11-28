import { createFileRoute } from "@tanstack/react-router";
import { useScrollReveal } from "@/hooks/use-reveal";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Work } from "@/components/portfolio/Work";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Process } from "@/components/portfolio/Process";

import { FAQ } from "@/components/portfolio/FAQ";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { LeadCapture } from "@/components/portfolio/LeadCapture";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rutwik Sakpal, Web Developer & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Rutwik Sakpal, Web Developer building modern web apps, eCommerce platforms, and CMS-based business solutions with JavaScript, WordPress, and Shopify.",
      },
      { property: "og:title", content: "Rutwik Sakpal, Web Developer" },
      {
        property: "og:description",
        content:
          "Full-stack developer specializing in JavaScript, WordPress, Shopify, and CMS-based application development. Selected work across websites, ecommerce, and applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Rutwik Sakpal",
          jobTitle: "Web Developer",
          email: "mailto:work@codewithrutwik.space",
          sameAs: [
            "https://www.linkedin.com/in/rutwiksakpal-dev/",
            "https://github.com/rutwiksakpal",
          ],
          knowsAbout: [
            "JavaScript",
            "Full Stack Development",
            "Frontend Development",
            "WordPress",
            "Shopify",
            "CMS Architecture",
            "REST APIs",
            "UI/UX",
            "SEO",
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  useScrollReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Skills />
        <Experience />
        <Process />
        <FAQ />

        <Contact />
      </main>
      <Footer />
      <LeadCapture />
    </div>
  );
}
