import { useState } from "react";
import { PROGRAM_DAYS, ROUTE_STOPS, type CityId } from "@/lib/program";
import { Eyebrow, H2, LEAD, Photo, Reg, Section } from "./ui";

type Filter = "all" | CityId;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: `Усі ${PROGRAM_DAYS.length} днів` },
  ...ROUTE_STOPS.map((stop) => ({ id: stop.id as Filter, label: stop.name })),
];

/**
 * Programme (#program): one registered card per day (4:3 photo with the «ДЕНЬ 01» badge,
 * title, text, mono tags) in a 1 / 2 / 3 column grid, with city filter pills. Filtered-out
 * days stay in the HTML (`hidden`), so the whole programme is in the prerender.
 */
export function Program() {
  const [filter, setFilter] = useState<Filter>("all");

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
              onClick={() => setFilter(item.id)}
              className={`min-h-10 cursor-pointer rounded-full border border-ink px-4 py-2 uppercase transition-colors ${
                filter === item.id ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-sakura/50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:pr-8">
        {PROGRAM_DAYS.map((day, i) => (
          <article
            key={day.title}
            hidden={filter !== "all" && filter !== day.city}
            className="ed-frame group flex flex-col justify-between"
          >
            <Reg />
            <div>
              <div className="relative border-b border-ink">
                <Photo
                  name={day.photo}
                  alt={day.alt}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, calc(100vw - 42px)"
                  className="aspect-[4/3]"
                  imgClassName="transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute top-3 left-3 border border-ink bg-paper px-2.5 py-1 font-mono text-[10px] font-semibold tracking-widest uppercase">
                  День {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-5">
                <h3 className="m-0 text-xl font-bold">{day.title}</h3>
                <p className="mt-2.5 mb-0 text-sm leading-relaxed text-muted">{day.text}</p>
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
