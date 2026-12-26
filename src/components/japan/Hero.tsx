import { useEffect, useRef, useState } from "react";
import {
  PRICE_TEXT,
  TRIP_DATES,
  TRIP_DAYS,
  TRIP_NIGHTS,
  TRIP_SUMMARY,
  TRIP_TITLE_LINES,
  TRIP_TITLE_MARK,
} from "@/lib/trip";
import { Marginalia, Photo, Reg, prefersReducedMotion } from "./ui";

/* ---------- Copy and data (edit here) */

const STATUS = "Весна 2027 · набір триває";
const PHONE = { href: "tel:+380992217373", text: "+38 099 221 73 73" };

/** Scenes of the framed photo: button label, photo (null = «[ФОТО]»), alt, coordinate pill. */
const SCENES: { label: string; photo: string | null; alt: string; coords: string }[] = [
  {
    label: "Кіото",
    photo: "photo-kyoto-pagoda",
    alt: "Пагода Ясака в Кіото ввечері",
    coords: "34.9985° N · KYOTO",
  },
  {
    label: "Токіо",
    photo: "photo-group-jump",
    alt: "Група PointCamp стрибає на площі в Токіо на тлі хмарочосів",
    coords: "35.6852° N · TOKYO",
  },
  {
    label: "Нара",
    photo: "photo-nara-deer-tall",
    alt: "Олень у парку Нари серед учасників поїздки",
    coords: "34.6851° N · NARA",
  },
];

const SCRAMBLE_POOL = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Hero (#top): status pill, display h1 with the sakura highlighter, mono fact line, lead,
 * CTAs, and the framed 4:5 photo with a three-scene switcher and a coordinate pill whose
 * text scrambles into place on every switch. A tap on the photo itself shows the next scene
 * (counter «1/3» in the corner), so the trick works on phones too.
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
      className="relative border-b border-ink px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:px-10"
    >
      <Marginalia>春の日本</Marginalia>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:pr-8">
        <div className="lg:col-span-7">
          <p className="m-0 inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase sm:text-[11px]">
            <span aria-hidden="true" className="size-2 flex-none rounded-full bg-jpred" />
            <span>{STATUS}</span>
          </p>

          <h1 className="mt-6 mb-0 text-[clamp(2.25rem,11.5vw,3rem)] leading-[1.04] font-extrabold tracking-[-0.025em] uppercase sm:text-6xl xl:text-[72px]">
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

          <p className="mt-7 mb-0 border-y border-ink/25 py-3 font-mono text-xs font-medium tracking-[0.08em] uppercase sm:text-sm">
            {TRIP_DATES} · {TRIP_DAYS} днів / {TRIP_NIGHTS} ночей ·{" "}
            <span className="whitespace-nowrap">{PRICE_TEXT}</span>
          </p>

          <p className="mt-5 mb-0 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {TRIP_SUMMARY}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a className="ed-btn" data-magnetic="" href="#form">
              Залишити заявку
            </a>
            <a className="ed-btn ed-btn--ghost ed-btn--mono" href={PHONE.href}>
              {PHONE.text}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="ed-frame p-2.5 sm:p-3">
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
                alt={current.alt}
                sizes="(min-width: 1024px) 460px, calc(100vw - 62px)"
                className="aspect-[4/5] w-full"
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
              className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px] tracking-wider uppercase"
            >
              {SCENES.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={i === scene}
                  onClick={() => setScene(i)}
                  className={`min-h-11 cursor-pointer border border-ink px-2 py-2 uppercase transition-colors ${
                    i === scene ? "bg-sakura font-semibold" : "bg-paper hover:bg-sakura/40"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
