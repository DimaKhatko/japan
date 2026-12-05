import {
  MAX_GROUP_SIZE,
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
      `Для батьків із дітьми ${PARTICIPANT_AGE}: ви їдете разом із дитиною`,
      `У групі до ${MAX_GROUP_SIZE} учасників`,
    ],
  },
  {
    kanji: "旅",
    title: "Маршрут",
    lines: [TRIP_ROUTE, "5 ночей у Токіо, 1 біля Фудзі, 3 в Кіото"],
  },
  {
    kanji: "伴",
    title: "Супровід",
    lines: ["Команда PointCamp з групою на всьому маршруті", "Організацію беремо на себе"],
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
          Японія навесні — <Mark>разом</Mark> із дитиною
        </h2>
        <p className={`mt-5 ${LEAD}`}>
          Сімейна подорож у спокійному темпі: невелика група, продуманий маршрут і команда, яка бере
          організацію на себе.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:pr-8 xl:grid-cols-4">
        {CARDS.map((card, i) => (
          <article key={card.title} className="ed-frame p-7">
            <Reg />
            <div className="flex items-center justify-between border-b border-gridline pb-4">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span
                lang="ja"
                aria-hidden="true"
                className={`flex size-12 items-center justify-center border border-ink font-jp text-2xl font-bold ${TILE_FILL[i]}`}
              >
                {card.kanji}
              </span>
            </div>
            <h3 className="mt-5 mb-0 text-xl font-bold sm:text-2xl">{card.title}</h3>
            <ul className="mt-4 mb-0 list-none space-y-2.5 p-0 text-sm text-muted sm:text-base">
              {card.lines.map((line) => (
                <li key={line} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-ink">
                    —
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
