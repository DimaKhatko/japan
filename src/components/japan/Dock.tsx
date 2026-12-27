import { useEffect, useState } from "react";
import { PRICE_EUR, PRICE_TEXT, TRIP_DATES_SHORT } from "@/lib/trip";

/** Sections tracked by the desktop dock, in page order. */
const LINKS: { id: string; label: string }[] = [
  { id: "highlights", label: "Що чекає" },
  { id: "route", label: "Маршрут" },
  { id: "program", label: "Програма" },
  { id: "price", label: "Вартість" },
  { id: "faq", label: "Питання" },
];

/**
 * Floating bottom pill. Appears after the hero and leaves when the lead form comes into
 * view; on phones it also hides while a section's own request button is visible. From md:
 * numbered section links (the current one on sakura) + «Заявка». Below md: dates (and the
 * price once it is approved) + «Заявка».
 */
export function Dock() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const contact = document.getElementById("contact");
      const contactInView = contact ? contact.getBoundingClientRect().top < vh * 0.85 : false;
      // Phones: the dock steps aside while another «Залишити заявку» button is on the screen.
      const ownButton =
        window.innerWidth < 768 &&
        Array.from(document.querySelectorAll('main .ed-btn[href="#form"]')).some((el) => {
          const box = el.getBoundingClientRect();
          return box.bottom > 66 && box.top < vh;
        });
      setVisible(window.scrollY > vh * 0.75 && !contactInView && !ownButton);
      // The current section: the one that crosses the line at 40% of the viewport. Between the
      // tracked sections (about, reviews) nothing is highlighted.
      let current: string | null = null;
      for (const link of LINKS) {
        const box = document.getElementById(link.id)?.getBoundingClientRect();
        if (box && box.top < vh * 0.4 && box.bottom > vh * 0.4) current = link.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      aria-label="Швидка навігація"
      inert={!visible}
      className={`fixed bottom-5 left-1/2 z-40 max-w-[calc(100vw-24px)] -translate-x-1/2 transition-all duration-300 motion-reduce:transition-none ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <div className="hidden items-center gap-1 rounded-[20px] border border-ink bg-paper/90 p-2 pr-2.5 shadow-float backdrop-blur-md md:flex">
        {LINKS.map((link, i) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? "true" : undefined}
            className={`rounded-full px-3 py-2 font-mono text-[11px] tracking-wider whitespace-nowrap text-ink uppercase no-underline transition-colors ${
              active === link.id ? "bg-sakura font-semibold" : "hover:bg-sakura/40"
            }`}
          >
            {String(i + 1).padStart(2, "0")} {link.label}
          </a>
        ))}
        <a href="#form" className="ed-btn ed-btn--sm -mt-[3px] ml-1 whitespace-nowrap">
          Заявка
        </a>
      </div>

      <div className="flex items-center gap-3 rounded-[20px] border border-ink bg-paper/95 p-2 pr-2.5 pl-4 shadow-float backdrop-blur-md md:hidden">
        <span className="font-mono text-[11px] font-semibold whitespace-nowrap uppercase">
          {TRIP_DATES_SHORT}
          {PRICE_EUR !== null && ` · ${PRICE_TEXT}`}
        </span>
        <a href="#form" className="ed-btn ed-btn--sm -mt-[3px] whitespace-nowrap">
          Заявка
        </a>
      </div>
    </nav>
  );
}
