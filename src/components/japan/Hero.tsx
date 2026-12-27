import { useEffect, useRef, useState } from "react";
import {
  PRICE_TEXT,
  TRIP_AUDIENCE,
  TRIP_DATES,
  TRIP_DAYS,
  TRIP_NIGHTS,
  TRIP_SUMMARY,
  TRIP_TITLE_LINES,
  TRIP_TITLE_MARK,
} from "@/lib/trip";
import { Arrow, Marginalia, Photo, Reg, prefersReducedMotion } from "./ui";

/* ---------- Copy and data (edit here) */

const STATUS = "Весна 2027 · набір триває";

/**
 * Scenes of the framed photo, in the order of the trip: button label, photo (null = «[ФОТО]»),
 * a wide photo below lg where the main one is a 4:5 crop, alt, coordinate pill. The slot is 4:5
 * from lg, so the main photo must be vertical: a wide one is stretched to its height and looks
 * blurred (Osaka, Dima, 27.12.2026). Bright shots of places, big cities first: «we are an urban
 * programme» (Dima, 26.12.2026).
 */
const SCENES: {
  label: string;
  photo: string | null;
  phone?: string;
  alt: string;
  coords: string;
  position?: string;
}[] = [
  {
    label: "Токіо",
    photo: "photo-loc-ginza-tall",
    alt: "Висотки на вулиці Гіндза в Токіо",
    coords: "35.6717° N · TOKYO",
    position: "object-[50%_78%] md:object-[50%_90%]",
  },
  {
    label: "Осака",
    photo: "photo-loc-osaka-tall",
    phone: "photo-loc-osaka",
    alt: "Хмарочоси Осаки, вигляд з району Умеда",
    coords: "34.7055° N · OSAKA",
    position: "object-[35%_60%]",
  },
  {
    label: "Нара",
    photo: "photo-loc-nara-deer",
    alt: "Олень перед брамою храму в Нарі",
    coords: "34.6851° N · NARA",
    position: "object-[50%_62%] lg:object-[50%_100%]",
  },
  {
    label: "Кіото",
    photo: "photo-loc-daigoji",
    alt: "Павільйон і червоний місток над ставком у храмі Дайго-дзі",
    coords: "34.9511° N · KYOTO",
    position: "object-[50%_25%]",
  },
];

const SCRAMBLE_POOL = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Hero (#top): status pill, display h1 with the sakura highlighter, the ticket line (dates,
 * price, request button), lead and trust line. On phones the photo comes right after the h1 and
 * the ticket line after it, compact (no status pill, no «Коли» / «Вартість» labels), so the
 * request button is visible without scrolling in a 390×664 window: the in-app browser bars take
 * the rest (Dima, 27.12.2026). From lg: text on the left, the framed 4:5 photo on the right, a four-scene switcher and a coordinate pill whose
 * text scrambles into place on every switch. A tap on the photo itself shows the next scene, on
 * phones too (tag «1/4 →» in the corner, never with the next city: Dima, 27.12.2026).
 */
export function Hero() {
  const [scene, setScene] = useState(0);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useEffect(() => {
    // The prerendered scene needs no effect; later switches scramble the coordinates.
    if (first.current) {
      first.current = false;
      return;
    }
    const el = coordsRef.current;
    const target = SCENES[scene].coords;
    if (!el || prefersReducedMotion()) return;
    let step = 0;
    const timer = window.setInterval(() => {
      el.textContent = target
        .split("")
        .map((ch, i) =>
          " ·°.".includes(ch) || i < step
            ? ch
            : SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)],
        )
        .join("");
      step += 1.25;
      if (step >= target.length) {
        el.textContent = target;
        window.clearInterval(timer);
      }
    }, 20);
    return () => {
      window.clearInterval(timer);
      el.textContent = target;
    };
  }, [scene]);

  const current = SCENES[scene];

  return (
    <section
      id="top"
      data-section="top"
      className="relative border-b border-ink px-5 pt-4 pb-12 sm:px-8 sm:pt-12 sm:pb-20 lg:px-10"
    >
      <Marginalia>春の日本</Marginalia>

      <div className="grid grid-cols-1 items-center gap-x-10 gap-y-4 sm:gap-y-6 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:pr-8">
        <div className="lg:col-span-7 lg:row-start-2">
          <p className="m-0 hidden items-center gap-2 rounded-full sm:inline-flex border border-ink bg-paper px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase">
            <span aria-hidden="true" className="size-2 flex-none rounded-full bg-jpred" />
            <span>{STATUS}</span>
          </p>

          <h1 className="mt-0 mb-0 text-[clamp(2.1rem,10.6vw,3rem)] leading-[1.04] font-extrabold tracking-[-0.025em] uppercase sm:mt-6 sm:text-6xl xl:text-[72px]">
            {/* The trailing space keeps the words apart for crawlers and copy-paste: the lines are
                    block spans, so without it the heading text reads as one word. */}
            {TRIP_TITLE_LINES.slice(0, -1).map((line) => (
              <span key={line} className="block">
                {line}{" "}
              </span>
            ))}
            <span className="block">
              {TRIP_TITLE_LINES[TRIP_TITLE_LINES.length - 1]}{" "}
              <span className="ed-mark ed-mark--intro">{TRIP_TITLE_MARK}</span>
            </span>
          </h1>
          <p className="mt-2 mb-0 text-lg leading-snug font-medium sm:mt-4 sm:text-2xl">
            {TRIP_AUDIENCE}
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1">
          <div className="ed-frame p-2 sm:p-3">
            <Reg />
            <button
              type="button"
              aria-label="Наступне фото"
              onClick={() => setScene((scene + 1) % SCENES.length)}
              className="relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left text-ink"
            >
              <Photo
                key={current.label}
                name={current.photo}
                tall={current.phone}
                phoneSizes="calc(100vw - 62px)"
                tallMedia="(max-width: 1023px)"
                alt={current.alt}
                sizes="(min-width: 1024px) 460px, calc(100vw - 62px)"
                className="aspect-[17/10] w-full sm:aspect-[16/10] lg:aspect-[4/5]"
                imgClassName={current.position}
                priority={scene === 0}
              />
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 border border-ink bg-paper/95 px-2.5 py-1 font-mono text-[11px] tracking-widest"
              >
                {scene + 1}/{SCENES.length} →
              </span>
              <span className="absolute bottom-3 left-3 m-0 inline-flex items-center gap-2 rounded-full border border-ink bg-paper/95 px-3.5 py-1.5">
                <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-jpred" />
                <span
                  ref={coordsRef}
                  className="font-mono text-[11px] font-medium tracking-wider uppercase"
                >
                  {current.coords}
                </span>
              </span>
            </button>

            <div
              role="group"
              aria-label="Фото з маршруту"
              className="mt-3 hidden grid-cols-4 gap-2 font-mono text-[11px] tracking-wider uppercase sm:grid"
            >
              {SCENES.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={i === scene}
                  onClick={() => setScene(i)}
                  className={`min-h-11 cursor-pointer border border-ink px-1 py-2 uppercase transition-colors ${
                    i === scene ? "bg-sakura font-semibold" : "bg-paper hover:bg-sakura/40"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:row-start-3">
          {/* Ticket line: when, how much, the request button. In the first phone screen. */}
          <div className="ed-frame grid grid-cols-[1.3fr_1fr] sm:grid-cols-[1.25fr_1fr_auto] lg:grid-cols-2 xl:grid-cols-[1.25fr_1fr_auto]">
            <Reg />
            <p className="m-0 px-4 py-3 sm:p-5">
              <span className="sr-only text-[13px] text-muted sm:not-sr-only sm:block">Коли</span>
              <span className="block text-lg leading-tight font-extrabold whitespace-nowrap sm:mt-1">
                {TRIP_DATES}
              </span>
              <span className="mt-1 block text-[13px] text-muted">
                {TRIP_DAYS} днів / {TRIP_NIGHTS} ночей
              </span>
            </p>
            <p className="m-0 border-l border-gridline px-4 py-3 sm:p-5">
              <span className="sr-only text-[13px] text-muted sm:not-sr-only sm:block">
                Вартість
              </span>
              <span className="block text-lg leading-tight font-extrabold whitespace-nowrap sm:mt-1">
                {PRICE_TEXT}
              </span>
              <span className="mt-1 block text-[13px] text-muted">переліт і віза окремо</span>
            </p>
            <div className="col-span-2 flex flex-col items-center justify-center gap-4 border-t border-dashed border-ink bg-sakura/30 px-4 pt-3 pb-4 sm:col-span-1 sm:border-t-0 sm:border-l sm:p-5 lg:col-span-2 lg:border-t lg:border-l-0 xl:col-span-1 xl:border-t-0 xl:border-l">
              <a className="ed-btn ed-pulse w-full whitespace-nowrap" href="#form">
                Залишити заявку <Arrow />
              </a>
              <a
                className="text-sm font-semibold text-ink underline decoration-1 underline-offset-4"
                href="#program"
              >
                Програма по днях
              </a>
            </div>
          </div>

          <p className="mt-6 mb-0 max-w-xl text-base leading-relaxed text-balance text-muted sm:text-lg">
            {TRIP_SUMMARY}
          </p>
          <p className="mt-4 mb-0 flex flex-col gap-1 text-[15px] text-muted sm:flex-row sm:gap-6">
            <span>
              <b className="text-ink">З 2011 року</b> організовуємо кемпи й подорожі
            </span>
            <span>
              <b className="text-ink">51 мандрівник</b> був із нами в Японії
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Not repeated from the lead (the cities are there). */
const TICKER = ["Tokyo Disneyland", "Сінкансен", "Олені в Нарі", "Чайна церемонія", "Shibuya Sky"];

/** Running line under the hero (decorative; everything in it is in the programme). */
export function Ticker() {
  return (
    <div aria-hidden="true" className="ed-ticker">
      {[0, 1, 2].map((copy) => (
        <div key={copy}>
          {TICKER.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
