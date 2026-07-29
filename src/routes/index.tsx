import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { MobileNav } from "@/components/portfolio/MobileNav";
import { WhatsAppFab } from "@/components/portfolio/WhatsAppFab";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Work } from "@/components/portfolio/Work";
import { Skills } from "@/components/portfolio/Skills";
import { Process } from "@/components/portfolio/Process";

import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rutwik Sakpal, Software Development Engineer & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Rutwik Sakpal, Software Development Engineer building modern web apps, eCommerce platforms, and CMS-based business solutions with JavaScript, WordPress, and Shopify.",
      },
      { property: "og:title", content: "Rutwik Sakpal, Software Development Engineer" },
      {
        property: "og:description",
        content:
          "Full-stack developer specializing in JavaScript, WordPress, Shopify, and CMS-based application development. 25+ projects delivered end-to-end.",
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
          jobTitle: "Software Development Engineer",
          email: "mailto:rutwiksakpal858@gmail.com",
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
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Skills />
        <Process />
        
        <Contact />
      </main>
      <Footer />
      <MobileNav />
      <WhatsAppFab />
    </div>
  );
}
