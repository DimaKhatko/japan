import { useEffect, useRef, useState } from "react";
import { ROUTE_STOPS } from "@/lib/program";
import { RouteMap } from "./RouteMap";
import { Eyebrow, H2, LEAD, Mark, Photo, Section, prefersReducedMotion } from "./ui";

/**
 * Route (#route): heading and the five places as large hairline rows on a
 * sakura thread, next to the map (sticky on the left from lg, above the rows below it). The
 * active row (hovered, in the middle of a touch screen, or open) is marked on the map. A row
 * opens an accordion (one at a time) with the dates, a short text and photos of its places
 * (a swipe strip on phones).
 * - Thread: a line at the left edge that draws itself with the scroll; bases are filled
 *   squares, day trips are hollow. Prerendered fully drawn.
 * - Every closed row shows a photo of the place and the whole row is the button. Nothing follows
 *   the pointer: the former cursor pill and floating photo covered the plus (Dima, 27.12.2026).
 * - Touch: the row nearest to the middle of the screen gets the same highlight and the
 *   others dim («live focus»), so the effect does not need a hover.
 */
export function Route() {
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLSpanElement>(null);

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
                onMouseEnter={() => setHovered(i)}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-10 -left-6 size-[13px] border border-ink sm:-left-8 md:top-[58px] lg:top-10 xl:top-[58px] ${stop.base ? "bg-ink" : "bg-paper"}`}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`route-${stop.id}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="relative flex min-h-[124px] w-full cursor-pointer flex-col justify-center gap-3 border-0 bg-transparent py-6 pr-[152px] pl-0 text-left text-ink md:min-h-[128px] md:flex-row md:items-center md:justify-between md:py-4 md:pr-[200px] lg:flex-col lg:items-start lg:justify-center xl:flex-row xl:items-center xl:justify-between"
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
                      className="ed-plus absolute top-1/2 right-0 flex size-8 flex-none -translate-y-1/2 items-center justify-center rounded-full border border-ink font-mono text-lg"
                    >
                      +
                    </span>
                  </span>
                  {/* The first photo of the place, until the row is open (the gallery has it). */}
                  {!isOpen && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 right-11 w-24 -translate-y-1/2 border border-ink bg-paper p-1 md:right-13 md:w-[124px]"
                    >
                      <Photo
                        name={stop.gallery[0].photo}
                        alt=""
                        sizes="124px"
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
                        className="ed-noscroll -mr-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pr-5 sm:-mr-8 sm:pr-8 md:mr-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:pr-0"
                      >
                        {stop.gallery.map((item, i) => {
                          // Desktop: two columns; with an odd number the first photo takes the whole row.
                          const wide = i === 0 && stop.gallery.length % 2 === 1;
                          return (
                            <figure
                              key={item.photo}
                              className={`m-0 w-[72%] flex-none snap-start sm:w-[46%] md:w-auto ${wide ? "md:col-span-2" : ""}`}
                            >
                              <div className="border border-ink bg-paper p-1.5">
                                <Photo
                                  name={item.photo}
                                  alt={item.alt}
                                  sizes={
                                    wide
                                      ? "(min-width: 768px) 640px, 72vw"
                                      : "(min-width: 768px) 320px, 72vw"
                                  }
                                  className={`aspect-[4/3] ${wide ? "md:aspect-[2/1]" : ""}`}
                                />
                              </div>
                              <figcaption className="mt-2 font-mono text-xs text-muted">
                                {item.caption}
                              </figcaption>
                            </figure>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
