import { useEffect, useRef, useState } from "react";
import { ROUTE_STOPS, type RouteStop } from "@/lib/program";
import { responsive } from "@/lib/responsive";
import { RouteMap } from "./RouteMap";
import { Eyebrow, H2, LEAD, Mark, Photo, Reg, Section, prefersReducedMotion } from "./ui";

/**
 * Route (#route): heading and the five places as large hairline rows on a
 * sakura thread, next to the map (sticky on the left from lg, above the rows below it). The
 * active row (hovered, in the middle of a touch screen, or open) is marked on the map. A row
 * opens an accordion (one at a time) with the dates, a short text and photos of its places
 * (a swipe strip on phones).
 * - Thread: a line at the left edge that draws itself with the scroll; bases are filled
 *   squares, day trips are hollow. Prerendered fully drawn.
 * - Fine pointers: the other rows dim, a «ДИВИТИСЬ» cursor pill follows the pointer with
 *   inertia and a tilted preview photo floats beside it.
 * - Touch: the row nearest to the middle of the screen gets the same highlight and the
 *   others dim («live focus»), so the effect does not need a hover.
 */
export function Route() {
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const box = list.getBoundingClientRect();
      const share = Math.min(1, Math.max(0, (vh * 0.62 - box.top) / box.height));
      if (threadRef.current) threadRef.current.style.transform = `scaleY(${share})`;
      if (!touch) return;
      const middle = vh * 0.5;
      const inside = box.top < middle && box.bottom > middle;
      const index = inside
        ? Array.from(list.querySelectorAll("[data-route-row]")).findIndex(
            (row) => row.getBoundingClientRect().bottom > middle,
          )
        : -1;
      setFocus(index < 0 ? null : index);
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

  useEffect(() => {
    if (hovered === null) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let frame = 0;
    let cx = pointer.current.x;
    let cy = pointer.current.y;
    let px = cx + 165;
    let py = cy - 20;
    const loop = () => {
      const { x, y } = pointer.current;
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      px += (x + 165 - px) * 0.11;
      py += (y - 20 - py) * 0.11;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${cx}px`;
        cursorRef.current.style.top = `${cy}px`;
      }
      if (previewRef.current) {
        previewRef.current.style.left = `${Math.min(window.innerWidth - 150, Math.max(150, px))}px`;
        previewRef.current.style.top = `${Math.min(window.innerHeight - 130, Math.max(130, py))}px`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [hovered]);

  // No cursor pill or floating photo over an open row: they would cover its text and map.
  const previewStop: RouteStop | null =
    hovered === null || hovered === open ? null : ROUTE_STOPS[hovered];

  const active = hovered ?? open ?? focus;

  return (
    <Section id="route" jp="旅程">
      <div className="border-b border-ink pb-8 lg:mr-8">
        <Eyebrow jp="旅程">Маршрут</Eyebrow>
        <h2 className={`mt-3 ${H2}`}>
          Пʼять місць за <Mark>десять днів</Mark>
        </h2>
        <p className={`mt-4 max-w-2xl ${LEAD}`}>
          Натисніть на місто, щоб побачити, що там у програмі.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-x-10 lg:mr-8 lg:grid-cols-12">
        <div className="mt-8 lg:sticky lg:top-10 lg:col-span-5">
          <RouteMap active={active} />
        </div>
        <div
          ref={listRef}
          className="ed-route-list relative divide-y divide-ink pl-6 sm:pl-8 lg:col-span-7"
          data-live={focus !== null && open === null ? "" : undefined}
          onMouseMove={(event) => {
            pointer.current = { x: event.clientX, y: event.clientY };
          }}
          onMouseLeave={() => setHovered(null)}
        >
          <span
            ref={threadRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[5px] w-[3px] origin-top border-0 bg-sakura"
          />
          {ROUTE_STOPS.map((stop, i) => {
            const isOpen = open === i;
            return (
              <article
                key={stop.id}
                className="ed-route-row relative"
                data-route-row=""
                data-focus={focus === i ? "" : undefined}
                data-open={isOpen ? "" : undefined}
                onMouseEnter={(event) => {
                  pointer.current = { x: event.clientX, y: event.clientY };
                  setHovered(i);
                }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-10 -left-6 size-[13px] border border-ink sm:top-12 sm:-left-8 ${stop.base ? "bg-ink" : "bg-paper"}`}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`route-${stop.id}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="relative flex min-h-[124px] w-full cursor-pointer flex-col justify-center gap-3 border-0 bg-transparent px-0 py-6 pr-[152px] text-left md:min-h-0 md:justify-between md:pr-0 text-ink sm:py-9 md:flex-row md:items-center"
                >
                  <span className="flex items-baseline">
                    <span className="ed-city text-3xl leading-none font-extrabold tracking-tight uppercase sm:text-5xl">
                      {stop.name}
                    </span>
                  </span>
                  <span className="flex items-center justify-between gap-5 md:justify-end">
                    <span className="font-mono text-xs tracking-wide text-muted uppercase">
                      {stop.role}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ed-plus absolute top-1/2 right-0 flex size-8 flex-none -translate-y-1/2 md:static md:translate-y-0 items-center justify-center rounded-full border border-ink font-mono text-lg"
                    >
                      +
                    </span>
                  </span>
                  {/* Phones have no floating preview: the first photo of the place sits in the row
                      until it is open. */}
                  {!isOpen && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 right-11 w-24 -translate-y-1/2 border border-ink bg-paper p-1 md:hidden"
                    >
                      <Photo
                        name={stop.gallery[0].photo}
                        alt=""
                        sizes="96px"
                        className="aspect-[4/3]"
                      />
                    </span>
                  )}
                </button>
                <div id={`route-${stop.id}`} className="ed-acc" data-open={isOpen ? "" : undefined}>
                  <div>
                    <div className="pb-8">
                      <span className="ed-chip">{stop.days}</span>
                      <p className="mt-3 mb-0 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                        {stop.text}
                      </p>
                      <div
                        role="region"
                        aria-label={`${stop.name}: фото`}
                        tabIndex={isOpen ? 0 : -1}
                        className="ed-noscroll -mr-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pr-5 sm:-mr-8 sm:pr-8 md:mr-0 md:pr-0"
                      >
                        {stop.gallery.map((item) => (
                          <figure
                            key={item.photo}
                            className="m-0 w-[72%] flex-none snap-start sm:w-[46%] md:w-0 md:flex-1"
                          >
                            <div className="border border-ink bg-paper p-1.5">
                              <Photo
                                name={item.photo}
                                alt={item.alt}
                                sizes="(min-width: 768px) 320px, 72vw"
                                className="aspect-[4/3]"
                              />
                            </div>
                            <figcaption className="mt-2 font-mono text-xs text-muted">
                              {item.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Pointer followers (fine pointers only; hidden by CSS on touch and reduced motion). */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="ed-cursor"
        data-on={previewStop ? "" : undefined}
      >
        ДИВИТИСЬ
      </div>
      <div
        ref={previewRef}
        aria-hidden="true"
        className="ed-preview"
        data-on={previewStop ? "" : undefined}
      >
        <Reg />
        <div className="ed-photo aspect-[4/3] w-full border border-ink/20">
          {previewStop && <img src={responsive(previewStop.gallery[0].photo, 480).src} alt="" />}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] tracking-wide uppercase">
          <span>{previewStop?.en ?? ""} · Japan</span>
          <span className="bg-sakura px-1.5 py-0.5">{previewStop?.days ?? ""}</span>
        </div>
      </div>
    </Section>
  );
}
