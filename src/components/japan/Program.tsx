import { useEffect, useRef, useState } from "react";
import { PROGRAM_DAYS, ROUTE_STOPS, type CityId } from "@/lib/program";
import { Eyebrow, H2, LEAD, Mark, Photo, Reg, Section, prefersReducedMotion } from "./ui";

/** First card of the ribbon that is a day in Japan (card 0 is the departure from Europe). */
const DAY_ONE = 1;

/**
 * Programme (#program): the day ribbon of the summer Japan landing in this style. One card per
 * day (photo, title, how we travel, 2–4 points) under a hairline rail; the card in the centre
 * is the active day: its dot grows, its date gets the sakura highlight and the card lifts. The
 * ribbon opens with 1 April in the centre and the departure card peeking on the left. The
 * place pills jump to the first day of a place and follow the ribbon. All days are in the HTML.
 */
export function Program() {
  const [current, setCurrent] = useState(DAY_ONE);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const cards = Array.from(strip.children) as HTMLElement[];
    const offCentre = (card: HTMLElement) => {
      const box = strip.getBoundingClientRect();
      const rect = card.getBoundingClientRect();
      return rect.left + rect.width / 2 - (box.left + strip.clientWidth / 2);
    };
    strip.scrollLeft += offCentre(cards[DAY_ONE]);
    let frame = 0;
    const mark = () => {
      frame = 0;
      let best = 0;
      cards.forEach((card, i) => {
        if (Math.abs(offCentre(card)) < Math.abs(offCentre(cards[best]))) best = i;
      });
      setCurrent(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(mark);
    };
    mark();
    strip.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      strip.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function goTo(index: number) {
    const strip = stripRef.current;
    const card = strip?.children[index];
    if (!strip || !card) return;
    const box = strip.getBoundingClientRect();
    const rect = card.getBoundingClientRect();
    strip.scrollBy({
      left: rect.left + rect.width / 2 - (box.left + strip.clientWidth / 2),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }
  const goToCity = (id: CityId) => goTo(PROGRAM_DAYS.findIndex((day) => day.cities[0] === id));

  /** Osaka has no day of its own before 9 April: its pill jumps there. */
  const place = PROGRAM_DAYS[current].cities[0];

  return (
    <Section id="program" jp="プログラム" className="overflow-hidden">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:pr-8">
        <div>
          <Eyebrow jp="プログラム">Програма</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            Плани на <Mark>кожен день</Mark>
          </h2>
          <p className={`mt-3 ${LEAD}`}>Програма попередня: порядок днів може змінитися.</p>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div
            role="group"
            aria-label="Перейти до міста"
            className="flex flex-wrap gap-2 font-mono text-xs tracking-wide uppercase"
          >
            {ROUTE_STOPS.map((stop) => (
              <button
                key={stop.id}
                type="button"
                aria-pressed={place === stop.id}
                onClick={() => goToCity(stop.id)}
                className={`min-h-10 cursor-pointer rounded-full border border-ink px-3.5 py-2 uppercase transition-colors ${
                  place === stop.id ? "bg-ink text-paper" : "bg-paper text-ink"
                }`}
              >
                {stop.name}
              </button>
            ))}
          </div>
          <div className="hidden flex-none gap-2 sm:flex">
            <button
              type="button"
              aria-label="Попередній день"
              className="ed-round"
              disabled={current === 0}
              onClick={() => goTo(current - 1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              aria-label="Наступний день"
              className="ed-round"
              disabled={current === PROGRAM_DAYS.length - 1}
              onClick={() => goTo(current + 1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={stripRef}
        tabIndex={0}
        role="region"
        aria-label="Програма по днях, гортайте вбік"
        className="ed-noscroll ed-days"
      >
        {PROGRAM_DAYS.map((day, i) => (
          <article key={day.date} className="ed-day" data-on={i === current ? "" : undefined}>
            <p className="ed-day__date">
              <span>{day.date}</span>
            </p>
            <span aria-hidden="true" className="ed-day__rail">
              <i />
            </span>
            <div className="ed-day__card ed-frame">
              <Reg />
              <Photo
                name={day.photo}
                kanji={day.kanji}
                alt={day.alt}
                sizes="340px"
                className="aspect-[16/10] border-b border-ink"
              />
              <div className="p-5">
                <h3 className="m-0 text-xl leading-tight font-bold">{day.title}</h3>
                <p className="mt-3 mb-0">
                  <span className="ed-tag">{day.how}</span>
                </p>
                <ul className="mt-4 mb-0 list-none space-y-2 p-0 text-[15px] leading-snug text-muted">
                  {day.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[7px] size-[7px] flex-none border border-ink bg-sakura"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
