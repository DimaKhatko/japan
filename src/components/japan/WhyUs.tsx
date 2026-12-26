import { Eyebrow, H2, LEAD, Photo, Section } from "./ui";

/* ---------- Copy and data (edit here) */

const COPY = {
  title: "Чому з нами",
  intro:
    "Організовуємо кемпи й подорожі з 2011 року. У 2026-му провели в Японії три групи й урахували цей досвід у новому маршруті.",
  host: "Групу веде Дима Хатько, засновник PointCamp, — від першого вечора в Сінагаві до аеропорту. 2, 3 і 7 квітня до нього приєднується місцевий гід.",
};

const STATS: { value: string; text: string; accent?: boolean }[] = [
  { value: "15", text: "років організовуємо кемпи й подорожі" },
  { value: "6000+", text: "учасників побували в наших кемпах і подорожах" },
  { value: "51", text: "мандрівник уже побував з нами в Японії" },
  { value: "3", text: "групи в Японії у 2026 році", accent: true },
];

const GALLERY: { photo: string; alt: string; caption: string; wide?: boolean; drop?: boolean }[] = [
  {
    photo: "photo-group-tokyo",
    alt: "Група PointCamp на вечірній вулиці в Токіо",
    caption: "Токіо",
  },
  {
    photo: "photo-group-kyoto",
    alt: "Група PointCamp біля пагоди Ясака в Кіото",
    caption: "Кіото",
    drop: true,
  },
  {
    photo: "photo-dima-group",
    alt: "Дима Хатько, засновник PointCamp, з учасниками поїздки до Японії",
    caption: "Дима з учасниками поїздки",
    wide: true,
  },
];

/**
 * Why us (#why): three-photo gallery (two squares, the second dropped by 32 px from sm,
 * and a wide one), heading, 2×2 stat grid with shared ink borders, and who leads the group.
 */
export function WhyUs() {
  return (
    <Section id="why" jp="信頼">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:pr-8">
        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          {GALLERY.map((item, i) => (
            <figure
              key={item.photo}
              className={`m-0 border border-ink bg-paper p-2 ${item.wide ? "col-span-2" : ""} ${item.drop ? "sm:mt-8" : ""}`}
            >
              <Photo
                name={item.photo}
                alt={item.alt}
                sizes={
                  item.wide
                    ? "(min-width: 1024px) 560px, calc(100vw - 58px)"
                    : "(min-width: 1024px) 270px, calc(50vw - 45px)"
                }
                className={item.wide ? "aspect-[16/10]" : "aspect-square"}
                imgClassName={item.wide ? "object-[50%_12%]" : ""}
              />
              <figcaption className="mt-2 font-mono text-[11px] tracking-wider text-muted uppercase">
                {String(i + 1).padStart(2, "0")} · {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="lg:col-span-6">
          <Eyebrow jp="信頼">Довіра</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>{COPY.title}</h2>
          <p className={`mt-4 ${LEAD}`}>{COPY.intro}</p>

          <div className="mt-8 grid grid-cols-2 border-t border-l border-ink bg-paper">
            {STATS.map((stat) => (
              <div
                key={stat.text}
                className={`border-r border-b border-ink p-5 sm:p-6 ${stat.accent ? "bg-sakura/30" : ""}`}
              >
                <p className="m-0 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
                  {stat.value}
                </p>
                <p
                  className={`mt-2 mb-0 text-xs sm:text-sm ${stat.accent ? "text-ink/80" : "text-muted"}`}
                >
                  {stat.text}
                </p>
              </div>
            ))}
          </div>

          <p className="mx-0 mt-8 mb-0 border-l-2 border-ink pl-5 text-base leading-relaxed text-ink/85 sm:text-lg">
            {COPY.host}
          </p>
        </div>
      </div>
    </Section>
  );
}
