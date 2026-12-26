import { useEffect, useRef, useState } from "react";
import { PROGRAM_DAYS, ROUTE_STOPS, type CityId } from "@/lib/program";
import { Eyebrow, H2, LEAD, Photo, Reg, Section, prefersReducedMotion } from "./ui";

type Filter = "all" | CityId;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: `Усі ${PROGRAM_DAYS.length} днів` },
  ...ROUTE_STOPS.map((stop) => ({ id: stop.id as Filter, label: stop.name })),
];

/**
 * Programme (#program): one registered card per day (4:3 photo with the date badge,
 * title, text, mono tags) with city filter pills. Below md the days are one horizontal
 * snap row with round arrows and a «1 / 10» counter (ten stacked cards were a quarter of
 * the phone page); from md a 2 / 3 column grid. Filtered-out days stay in the HTML
 * (`hidden`), so the whole programme is in the prerender.
 */
export function Program() {
  const [filter, setFilter] = useState<Filter>("all");
  const [current, setCurrent] = useState(1);
  const stripRef = useRef<HTMLDivElement>(null);
  const total = PROGRAM_DAYS.filter((d) => filter === "all" || d.cities.includes(filter)).length;

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = Array.from(strip.children).filter((c) => !(c as HTMLElement).hidden);
      const left = strip.getBoundingClientRect().left;
      const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
      const index = cards.findIndex((c) => c.getBoundingClientRect().right > left + 80);
      setCurrent(atEnd ? cards.length : Math.max(1, index + 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    strip.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      strip.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function pick(id: Filter) {
    setFilter(id);
    setCurrent(1);
    stripRef.current?.scrollTo({ left: 0 });
  }

  const step = (direction: 1 | -1) => {
    const strip = stripRef.current;
    const card = strip?.querySelector<HTMLElement>("article:not([hidden])");
    if (!strip || !card) return;
    strip.scrollBy({
      left: direction * (card.offsetWidth + 16),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <Section id="program" jp="プログラム">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:pr-8">
        <div>
          <Eyebrow jp="プログラム">Програма</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>Плани на кожен день</h2>
          <p className={`mt-3 ${LEAD}`}>Програма попередня: порядок днів може змінитися.</p>
        </div>

        <div
          role="group"
          aria-label="Показати дні за містом"
          className="flex flex-wrap gap-2 font-mono text-xs tracking-wider uppercase"
        >
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={filter === item.id}
              onClick={() => pick(item.id)}
              className={`min-h-10 cursor-pointer rounded-full border border-ink px-4 py-2 uppercase transition-colors ${
                filter === item.id ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-sakura/50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between md:hidden">
        <p aria-live="polite" className="m-0 font-mono text-xs tracking-wider">
          {current} / {total}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Попередній день"
            className="ed-round"
            onClick={() => step(-1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Наступний день"
            className="ed-round"
            onClick={() => step(1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref={stripRef}
        className="ed-noscroll -mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 py-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:py-0 lg:grid-cols-3 lg:pr-8"
      >
        {PROGRAM_DAYS.map((day) => (
          <article
            key={day.date}
            hidden={filter !== "all" && !day.cities.includes(filter)}
            className="ed-frame group flex w-[82vw] max-w-[340px] flex-none snap-start flex-col justify-between md:w-auto md:max-w-none"
          >
            <Reg />
            <div>
              <div className="relative border-b border-ink">
                <Photo
                  name={day.photo}
                  kanji={day.kanji}
                  alt={day.alt}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 340px"
                  className="aspect-[4/3]"
                  imgClassName="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute top-3 left-3 border border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase">
                  {day.date}
                </span>
              </div>
              <div className="p-5">
                <h3 className="m-0 text-xl font-bold">{day.title}</h3>
                <p className="mt-2.5 mb-0 text-[15px] leading-relaxed text-muted">{day.text}</p>
              </div>
            </div>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 px-5 pt-2 pb-5">
              {day.tags.map((tag) => (
                <li key={tag} className="ed-tag">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
