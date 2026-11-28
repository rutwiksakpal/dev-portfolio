import { useEffect } from "react";

/**
 * Subtle scroll-reveal for blocks marked with `data-reveal`.
 *
 * Progressive enhancement: content is fully visible by default (SSR, no JS,
 * reduced motion, or no IntersectionObserver support). Only blocks that start
 * below the viewport are gently faded/slid in as they enter view, once.
 * Blocks using `data-reveal="group"` stagger their `[data-reveal-item]`
 * children instead of animating the container itself.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const pending: HTMLElement[] = [];
    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      // Already in (or above) the viewport on load: leave it untouched.
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) continue;
      el.classList.add("reveal-pending");
      pending.push(el);
      observer.observe(el);
    }

    const clear = () => {
      observer.disconnect();
      for (const el of pending) el.classList.remove("reveal-pending", "reveal-visible");
    };
    // If the visitor switches to reduced motion mid-session, show everything.
    const onMotionChange = () => {
      if (motion.matches) clear();
    };
    motion.addEventListener("change", onMotionChange);

    return () => {
      motion.removeEventListener("change", onMotionChange);
      clear();
    };
  }, []);
}
