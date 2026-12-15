import { lazy, Suspense } from "react";
import { TEASER_SEASON, TRIP_TITLE_LINES, TRIP_TITLE_MARK } from "@/lib/trip";
import { Logo } from "./Logo";
import { Eyebrow, H2, Marginalia, Photo, Reg } from "./ui";
import { Subscribe } from "./Subscribe";

const Footer = lazy(() => import("./Footer").then((m) => ({ default: m.Footer })));

/* ---------- Copy and data (edit here) */

const COPY = {
  status: "Скоро · нова програма",
  facts: `${TEASER_SEASON} · сімейний формат · сезон сакури`,
  lead: "Готуємо нову програму PointCamp — подорож до Японії для батьків із дітьми. Це весняна поїздка: квітень, сезон сакури, Токіо та Кіото. Програму, дати й вартість опублікуємо на цій сторінці.",
  follow: "Про старт набору першими напишемо в Telegram-каналі та Instagram.",
  question: "Є питання вже зараз?",
};

const TELEGRAM_CHANNEL = "https://t.me/pointcamp";
const INSTAGRAM = "https://www.instagram.com/point_camp";
const PHONE = { href: "tel:+380992217373", text: "+38 099 221 73 73" };

/** Three short teaser cards: what is already known about the programme. */
const CARDS: { kanji: string; title: string; text: string; tile: string }[] = [
  {
    kanji: "春",
    title: "Весна",
    text: "Квітень 2027 року, сезон сакури.",
    tile: "bg-sakura",
  },
  {
    kanji: "家",
    title: "Сімейний формат",
    text: "Батьки їдуть разом із дітьми, невеликою групою.",
    tile: "bg-sakura/60",
  },
  {
    kanji: "旅",
    title: "Від Токіо до Кіото",
    text: "Маршрут уже складаємо, а організацію беремо на себе.",
    tile: "bg-sakura/30",
  },
];

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * «Coming soon» page (SITE_STAGE = "teaser"): announces the new family programme in the
 * Neo-Tokyo Editorial style and sends visitors to the Telegram channel and Instagram.
 * The two subscribe buttons are the page's only job, so they sit in the first screen (no
 * pop-up: it would cover the announcement on phones and in the Instagram in-app browser)
 * and repeat once at the end. No prices, no form, no programme details.
 */
export function Teaser() {
  return (
    <div className="relative min-h-screen overflow-x-clip text-ink">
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
          <a
            className="ed-btn min-h-10 flex-none px-5 py-2 text-xs whitespace-nowrap"
            href={TELEGRAM_CHANNEL}
            {...external}
          >
            Telegram-канал
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl border-x border-gridline bg-paper/60">
        <section
          id="top"
          className="relative border-b border-ink px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:px-10"
        >
          <Marginalia>春の日本</Marginalia>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:pr-8">
            <div className="lg:col-span-7">
              <p className="m-0 inline-flex items-center gap-2 rounded-full border border-ink bg-paper px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase">
                <span
                  aria-hidden="true"
                  className="size-2 flex-none rounded-full border border-ink bg-sakura"
                />
                <span>{COPY.status}</span>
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
                {COPY.facts}
              </p>

              <p className="mt-5 mb-0 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {COPY.lead}
              </p>

              <p className="mt-6 mb-0 max-w-xl text-base font-semibold">{COPY.follow}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
                <a className="ed-btn" href={TELEGRAM_CHANNEL} {...external}>
                  Підписатися в Telegram
                </a>
                <a className="ed-btn ed-btn--ghost" href={INSTAGRAM} {...external}>
                  Підписатися в Instagram
                </a>
              </div>
              <Subscribe placement="hero" />
            </div>

            <div className="lg:col-span-5">
              <div className="ed-frame p-2.5 sm:p-3">
                <Reg />
                <div className="relative">
                  <Photo
                    name="photo-kyoto-yasaka"
                    alt="Вулиця старого Кіото з пагодою Ясака на заході сонця"
                    sizes="(min-width: 1024px) 460px, calc(100vw - 62px)"
                    className="aspect-[4/5] w-full"
                    priority
                  />
                  {/* The one red element of the screen: the «coming soon» seal. */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 flex size-24 -rotate-[11deg] flex-col items-center justify-center rounded-full border-2 border-jpred bg-paper/90 text-center text-jpred"
                  >
                    <span className="font-mono text-[9px] font-semibold tracking-widest">
                      SPRING &apos;27
                    </span>
                    <span className="my-0.5 border-y border-jpred px-1 text-sm font-extrabold uppercase">
                      Скоро
                    </span>
                    <span className="font-mono text-[8px]">POINT CAMP</span>
                  </span>
                  <p className="absolute bottom-3 left-3 m-0 inline-flex items-center gap-2 rounded-full border border-ink bg-paper/95 px-3.5 py-1.5">
                    <span
                      aria-hidden="true"
                      className="size-1.5 flex-none rounded-full border border-ink bg-sakura"
                    />
                    <span className="font-mono text-[11px] font-medium tracking-wider uppercase">
                      34.9985° N · KYOTO
                    </span>
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] tracking-wider uppercase">
                  <span className="text-muted">Kyoto · Japan</span>
                  <span className="bg-sakura px-2 py-0.5 font-semibold">Spring &apos;27</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative border-b border-ink px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
          <Marginalia>予告</Marginalia>
          <div className="lg:pr-8">
            <Eyebrow jp="予告">Анонс</Eyebrow>
            <h2 className={`mt-3 max-w-2xl ${H2}`}>Що вже відомо</h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CARDS.map((card, i) => (
                <article key={card.title} className="ed-frame p-7">
                  <Reg />
                  <div className="flex items-center justify-between border-b border-gridline pb-4">
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      lang="ja"
                      aria-hidden="true"
                      className={`flex size-12 items-center justify-center border border-ink font-jp text-2xl font-bold ${card.tile}`}
                    >
                      {card.kanji}
                    </span>
                  </div>
                  <h3 className="mt-5 mb-0 text-xl font-bold sm:text-2xl">{card.title}</h3>
                  <p className="mt-3 mb-0 text-sm leading-relaxed text-muted sm:text-base">
                    {card.text}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-ink bg-paper p-6 sm:p-8 md:flex-row md:items-center">
              <div>
                <p className="m-0 text-xl leading-snug font-bold sm:text-2xl">{COPY.follow}</p>
                <p className="mt-2 mb-0 text-sm text-muted sm:text-base">
                  {COPY.question}{" "}
                  <a href={PHONE.href} className="font-mono font-medium whitespace-nowrap text-ink">
                    {PHONE.text}
                  </a>
                </p>
              </div>
              <div className="flex flex-none flex-wrap gap-3">
                <a className="ed-btn" href={TELEGRAM_CHANNEL} {...external}>
                  Telegram-канал
                </a>
                <a className="ed-btn ed-btn--ghost" href={INSTAGRAM} {...external}>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}
