import { useEffect, useRef, useState } from "react";
import {
  PRICE_EXTRAS,
  PRICE_INCLUDED,
  PRICE_TEXT,
  TRIP_DATES,
  TRIP_DAYS,
  TRIP_NIGHTS,
} from "@/lib/trip";
import { Eyebrow, H2, Mark, Reg, Section, prefersReducedMotion } from "./ui";
import { Subscribe } from "./Subscribe";

/** Bar heights (px) of the decorative barcode on the ticket stub. */
const BARCODE = [4, 2, 6, 2, 4, 8, 2, 4, 6, 2, 4, 8, 2, 4];

/**
 * Price (#price). Left (sticky from lg): the «Point Camp Pass» ticket — sakura strip,
 * price, dates, route, a perforated stub with a barcode; a click stamps the red seal, and
 * hovering the CTA lifts the stub. Right: what is included (boxes fill one by one when the
 * list scrolls into view) and the «Оплачується окремо» table. All numbers: src/lib/trip.ts.
 */
export function Price() {
  const [stamped, setStamped] = useState(false);
  const [lift, setLift] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    if (list.getBoundingClientRect().top < window.innerHeight) return;
    const rows = Array.from(list.children);
    rows.forEach((row) => row.setAttribute("data-armed", ""));
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        rows.forEach((row, i) =>
          timers.push(window.setTimeout(() => row.removeAttribute("data-armed"), i * 110)),
        );
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(list);
    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      rows.forEach((row) => row.removeAttribute("data-armed"));
    };
  }, []);

  return (
    <Section id="price" jp="料金">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:pr-8">
        <aside className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <Eyebrow jp="料金">Вартість</Eyebrow>
            <span className="hidden font-mono text-[10px] tracking-wider text-muted uppercase sm:block">
              Натисніть на квиток — поставимо штамп
            </span>
          </div>

          <button
            type="button"
            aria-pressed={stamped}
            aria-label="Квиток Point Camp Pass: поставити штамп"
            onClick={() => setStamped((value) => !value)}
            className="ed-ticket block w-full cursor-pointer border-0 bg-transparent p-0 text-left text-ink select-none"
            data-stamped={stamped ? "" : undefined}
            data-lift={lift ? "" : undefined}
          >
            <span className="flex items-stretch">
              <span className="relative block flex-1 border border-r-0 border-ink bg-paper">
                <Reg corners="tl bl" />
                <span className="block border-b border-ink bg-sakura px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase">
                  Point Camp Pass · Spring 2027
                </span>
                <span className="relative block p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="ed-seal absolute right-3 bottom-2 z-10 flex size-[88px] flex-col items-center justify-center rounded-full border-2 border-jpred bg-paper/90 text-center text-jpred"
                  >
                    <span className="font-mono text-[9px] font-semibold tracking-widest">
                      SPRING &apos;27
                    </span>
                    <span className="my-0.5 border-y border-jpred px-1 text-xs font-extrabold uppercase">
                      Pass
                    </span>
                    <span className="font-mono text-[8px]">POINT CAMP</span>
                  </span>

                  <span className="block text-5xl leading-none font-extrabold tracking-tight whitespace-nowrap sm:text-6xl">
                    {PRICE_TEXT}
                  </span>
                  <span className="mt-2 block font-mono text-xs tracking-wider text-ink/80 uppercase">
                    {TRIP_DAYS} днів / {TRIP_NIGHTS} ночей · {TRIP_DATES}
                  </span>
                  <span className="mt-6 block border-t border-gridline pt-4 font-mono text-[11px] font-semibold tracking-wider uppercase">
                    Tokyo → Kawaguchiko → Kyoto
                  </span>
                </span>
              </span>

              <span
                aria-hidden="true"
                className="ed-stub relative flex w-20 flex-col items-center justify-between border border-l-0 border-ink bg-paper px-2 py-3 sm:w-24"
                style={{ borderLeft: "1px dashed var(--ink)" }}
              >
                <Reg corners="tr br" />
                <span className="w-full border border-ink bg-sakura py-0.5 text-center font-mono text-[9px] font-semibold">
                  JP·27
                </span>
                <span className="my-2 flex h-24 w-9 flex-col justify-between">
                  {BARCODE.map((height, i) => (
                    <span key={i} className="block bg-ink" style={{ height }} />
                  ))}
                </span>
                <span className="font-mono text-[9px] text-muted">ADMIT 1</span>
              </span>
            </span>
          </button>

          <a
            href="#form"
            data-magnetic=""
            className="ed-btn mt-6 w-full"
            onMouseEnter={() => setLift(true)}
            onMouseLeave={() => setLift(false)}
            onFocus={() => setLift(true)}
            onBlur={() => setLift(false)}
          >
            Забронювати місце
          </a>
        </aside>

        <div className="lg:col-span-7">
          <Eyebrow jp="含む">Включено</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            У вартість <Mark>входить</Mark>
          </h2>

          <ul
            ref={listRef}
            className="mt-8 mb-0 list-none divide-y divide-ink border-t border-ink p-0"
          >
            {PRICE_INCLUDED.map((item) => (
              <li key={item} className="flex items-start justify-between gap-4 py-4">
                <span className="text-sm sm:text-base">{item}</span>
                <span aria-hidden="true" className="ed-box mt-0.5">
                  <svg
                    className="size-3"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M2 6.5L4.5 9L10 3" />
                  </svg>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <h3 className="m-0 text-2xl font-bold">Оплачується окремо</h3>
            <p className="mt-1 mb-0 text-sm text-muted">
              Допоможемо з квитками, дорогою до міста вильоту та оформленням візи.
            </p>
            <dl className="mt-5 mb-0 divide-y divide-ink border border-ink bg-paper">
              {PRICE_EXTRAS.map((item) => (
                <div
                  key={item.text}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4"
                >
                  <dt className="text-sm sm:text-base">{item.text}</dt>
                  <dd className="m-0 font-mono text-xs font-semibold sm:text-sm">{item.note}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Subscribe placement="price" />
        </div>
      </div>
    </Section>
  );
}
