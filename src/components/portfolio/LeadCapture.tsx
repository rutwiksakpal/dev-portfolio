import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { LeadDialog } from "./LeadDialog";
import { markLeadDismissed, shouldAutoShowLead } from "@/lib/lead-storage";

const AUTO_SHOW_DELAY = 1400;

/**
 * Site-wide lead capture:
 * - First-time visitors (mobile and desktop) get the popup once, shortly after
 *   the page settles. It never reappears after a close or a submission, and
 *   never interrupts an anchor deep-link (e.g. an ad pointing at #contact).
 * - On mobile, a sticky bottom bar keeps the form one tap away at all times.
 */
export function LeadCapture() {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState("popup-auto");
  const [barVisible, setBarVisible] = useState(false);

  useEffect(() => {
    if (!shouldAutoShowLead()) return;
    const timer = window.setTimeout(() => {
      // Re-check: the visitor may have opened a form or the menu meanwhile.
      const menuOpen = document.querySelector(".site-header.menu-open");
      if (!menuOpen && shouldAutoShowLead()) {
        setSource("popup-auto");
        setOpen(true);
      }
    }, AUTO_SHOW_DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  // The bar slides in once the visitor starts scrolling, so it never covers
  // the hero's own call-to-action on short screens.
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const onScroll = () => setBarVisible(mobile.matches && window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    mobile.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mobile.removeEventListener("change", onScroll);
    };
  }, []);

  function openFrom(sourceId: string) {
    setSource(sourceId);
    setOpen(true);
  }

  function handleOpenChange(next: boolean) {
    if (!next) markLeadDismissed();
    setOpen(next);
  }

  return (
    <>
      <LeadDialog open={open} source={source} onOpenChange={handleOpenChange} />
      <div
        className={`lead-bar${barVisible ? " is-visible" : ""}`}
        role="region"
        aria-label="Quick contact"
      >
        <a
          className="lead-bar-whatsapp"
          href="https://wa.me/919637782385"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={20} strokeWidth={1.8} />
        </a>
        <button
          type="button"
          className="btn-primary lead-bar-cta"
          onClick={() => openFrom("popup-mobile-bar")}
        >
          Start a project <ArrowUpRight size={17} />
        </button>
      </div>
    </>
  );
}
