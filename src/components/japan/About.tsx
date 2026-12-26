import {
  GROUP_RANGE,
  PARTICIPANT_AGE,
  TRIP_DATES,
  TRIP_DAYS,
  TRIP_NIGHTS,
  TRIP_ROUTE,
} from "@/lib/trip";
import { Eyebrow, H2, LEAD, Mark, Reg, Section } from "./ui";

/* ---------- Copy and data (edit here; every number comes from src/lib/trip.ts) */

const CARDS: { kanji: string; title: string; lines: string[] }[] = [
  {
    kanji: "日",
    title: "Коли",
    lines: [TRIP_DATES, `${TRIP_DAYS} днів / ${TRIP_NIGHTS} ночей у Японії`],
  },
  {
    kanji: "誰",
    title: "Для кого",
    lines: [
      `Мами й тати з дітьми ${PARTICIPANT_AGE}, пари, дорослі без компанії`,
      `У групі ${GROUP_RANGE} гостей`,
    ],
  },
  {
    kanji: "旅",
    title: "Маршрут",
    lines: [TRIP_ROUTE, "На день: Фудзі, Нара й Кіото"],
  },
  {
    kanji: "伴",
    title: "Супровід",
    lines: ["Дима Хатько, засновник PointCamp, з групою всю поїздку", "Місцевий гід — 3 дні"],
  },
];

/** Fill of the kanji tile: fades from sakura to paper across the cards. */
const TILE_FILL = ["bg-sakura", "bg-sakura/70", "bg-sakura/45", "bg-sakura/25"];

/**
 * About (#about): intro and four fact cards (dates, who it is for, route, escort). Each
 * card is a registered frame with its number and a kanji tile.
 */
export function About() {
  return (
    <Section id="about" jp="はじめに">
      <div className="max-w-2xl lg:pr-8">
        <Eyebrow jp="はじめに">Знайомство</Eyebrow>
        <h2 className={`mt-3 ${H2}`}>
          Доросла подорож, у яку можна взяти <Mark>дітей</Mark>
        </h2>
        <p className={`mt-5 ${LEAD}`}>
          Ви бачите Японію, про яку мріяли, а дитина — свою: Disneyland, teamLab і оленів у Нарі.
          Готелі, переїзди, квитки й валізи — на нас.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-3 md:mt-12 md:gap-6 md:grid-cols-2 lg:pr-8 xl:grid-cols-4">
        {CARDS.map((card, i) => (
          <article key={card.title} className="ed-frame flex gap-4 p-5 md:block md:p-7">
            <Reg />
            <div className="flex-none md:flex md:items-center md:justify-between md:border-b md:border-gridline md:pb-4">
              <span className="hidden font-mono text-xs text-muted md:inline">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                lang="ja"
                aria-hidden="true"
                className={`flex size-12 items-center justify-center border border-ink font-jp text-2xl font-bold ${TILE_FILL[i]}`}
              >
                {card.kanji}
              </span>
            </div>
            <div>
              <h3 className="m-0 text-xl font-bold sm:text-2xl md:mt-5">{card.title}</h3>
              <ul className="mt-2 mb-0 list-none space-y-1.5 p-0 text-[15px] text-muted sm:text-base md:mt-4 md:space-y-2.5">
                {card.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
