import { Suspense, lazy, useEffect, useRef, useState, type MouseEvent } from "react";
import { useReplayWhenHydrated } from "@/lib/prehydration";
import { Logo } from "./Logo";

const loadMenu = () => import("./MobileMenu");
const MobileMenu = lazy(loadMenu);
/** Start fetching the menu chunk as soon as the burger is hovered, touched or focused. */
const preloadMenu = () => void loadMenu();

/** Section anchors of the desktop nav (from xl) and of the mobile menu. */
const NAV_LINKS: readonly { href: string; label: string }[] = [
  { href: "#about", label: "Про подорож" },
  { href: "#why", label: "Чому з нами" },
  { href: "#route", label: "Маршрут" },
  { href: "#program", label: "Програма" },
  { href: "#price", label: "Вартість" },
  { href: "#faq", label: "Питання" },
];

/**
 * Sticky header at every width: logo + «JAPAN · SPRING 2027», mono nav from xl, the ink
 * CTA pill from md, the burger (lazy MobileMenu) below xl, and the 2 px sakura reading
 * progress line under the bar.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  // The lazy menu is mounted on the first open and stays mounted (keeps its close animation).
  const [menuRequested, setMenuRequested] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  // A tap on the burger before hydration was held by the inline guard; replayed here.
  useReplayWhenHydrated(burgerRef);
  // Anchor picked in the menu: scrolled to once the sheet has closed and released the scroll lock.
  const pendingHash = useRef<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const share = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${share})`;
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

  function onMenuLinkClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    event.preventDefault();
    pendingHash.current = href;
    setOpen(false);
  }

  function onMenuCloseAutoFocus(event: Event) {
    event.preventDefault();
    const hash = pendingHash.current;
    // Closed with Escape, the overlay or the close button: focus goes back to the burger.
    if (!hash) {
      burgerRef.current?.focus();
      return;
    }
    pendingHash.current = null;
    requestAnimationFrame(() => {
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      window.history.pushState(null, "", hash);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          aria-label="PointCamp — на початок сторінки"
          className="flex shrink-0 items-center gap-2.5 no-underline"
        >
          <Logo className="text-ink [--logo-h:22px] sm:[--logo-h:24px]" />
          <span aria-hidden="true" className="hidden h-4 w-px bg-ink/25 sm:block" />
          <span className="hidden font-mono text-[10px] tracking-[0.16em] text-muted uppercase sm:block">
            Japan · Spring 2027
          </span>
        </a>

        <nav
          aria-label="Розділи сторінки"
          className="hidden items-center gap-5 font-mono text-[11px] tracking-[0.1em] uppercase xl:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-1.5 py-0.5 text-ink/80 no-underline transition-colors hover:bg-sakura hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            className="ed-btn hidden min-h-10 flex-none px-5 py-2 text-xs whitespace-nowrap md:inline-flex"
            data-magnetic=""
            href="#form"
          >
            Залишити заявку
          </a>

          <button
            ref={burgerRef}
            type="button"
            aria-label="Відкрити меню"
            aria-haspopup="dialog"
            data-replay=""
            aria-expanded={open}
            onClick={() => {
              setMenuRequested(true);
              setOpen(true);
            }}
            onPointerEnter={preloadMenu}
            onTouchStart={preloadMenu}
            onFocus={preloadMenu}
            className="grid size-11 cursor-pointer place-items-center border border-ink bg-paper xl:hidden"
          >
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
              <path
                d="M1 1h18M1 7h18M1 13h18"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
              />
            </svg>
          </button>
          {menuRequested && (
            <Suspense fallback={null}>
              <MobileMenu
                open={open}
                onOpenChange={setOpen}
                links={NAV_LINKS}
                onLinkClick={onMenuLinkClick}
                onCloseAutoFocus={onMenuCloseAutoFocus}
              />
            </Suspense>
          )}
        </div>
      </div>

      {/* Reading progress: 2 px sakura line, scaled by the scroll position. */}
      <div aria-hidden="true" className="h-[2px] w-full">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-sakura" />
      </div>
    </header>
  );
}
