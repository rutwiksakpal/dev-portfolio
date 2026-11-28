import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
];

const sectionIds = [
  "top",
  "about",
  "services",
  "work",
  "skills",
  "experience",
  "process",
  "faq",
  "contact",
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Subtle elevation once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = `#${entry.target.id}`;
          setActive(links.some((link) => link.href === id) ? id : "");
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("summary")?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = [
        toggleRef.current,
        ...Array.from(
          menuRef.current?.querySelectorAll<HTMLElement>(
            "summary, details[open] a, .mobile-menu-cta",
          ) ?? [],
        ),
      ].filter((item): item is HTMLElement => Boolean(item));
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className={`site-header ${open ? "menu-open" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="header-inner container-editorial" aria-label="Main navigation">
        <a href="#top" onClick={() => setOpen(false)} aria-label="Rutwik Sakpal, home">
          <Logo />
        </a>
        <div className="desktop-nav">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="btn-primary desktop-contact">
          Let's talk <ArrowUpRight size={16} />
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      {open && (
        <div ref={menuRef} id="mobile-menu" className="mobile-menu">
          <div className="mobile-menu-inner">
            <p className="menu-caption">Explore the portfolio</p>
            <details open>
              <summary>
                Discover <ChevronDown size={18} />
              </summary>
              <div className="menu-links">
                {links.slice(0, 3).map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            </details>
            <details>
              <summary>
                More about me <ChevronDown size={18} />
              </summary>
              <div className="menu-links">
                {links.slice(3).map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
                <a href="#process" onClick={() => setOpen(false)}>
                  My process
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </details>
            <a
              href="#contact"
              className="btn-primary mobile-menu-cta"
              onClick={() => setOpen(false)}
            >
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
