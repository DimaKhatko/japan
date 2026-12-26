import { useEffect } from "react";

/**
 * Phones: every request button (`.ed-pulse`) shows a soft sakura ring twice when it scrolls
 * into view (as on the summer Japan landing; the dock and the header have no pulse). The class
 * is added once; without JS or with reduced motion the button is simply still.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.6 },
    );
    const scan = () =>
      document.querySelectorAll(".ed-pulse").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    scan();
    // Lazy sections hydrate later and may replace their nodes.
    const timer = window.setTimeout(scan, 2500);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, []);
  return null;
}
