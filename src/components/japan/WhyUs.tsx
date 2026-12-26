import { Eyebrow, H2, LEAD, Mark, Photo, Section } from "./ui";

/* ---------- Copy and data (edit here) */

const COPY = {
  host: "Дима Хатько, засновник PointCamp, з групою всю поїздку: від першого вечора в Сінагаві до аеропорту. 2, 3 і 7 квітня до нього приєднується місцевий гід.",
};

/** 2011 and 51 are in the hero, the group size in «Без поспіху»: not repeated here. */
const STATS: { value: string; text: string; accent?: boolean }[] = [
  { value: "3 дні", text: "з місцевим гідом", accent: true },
  { value: "3 групи", text: "провели в Японії у 2026 році" },
  { value: "6000+", text: "учасників у наших кемпах і подорожах" },
];

const GALLERY: { photo: string; alt: string; caption: string; wide?: boolean }[] = [
  {
    photo: "photo-dima-group",
    alt: "Дима Хатько, засновник PointCamp, з учасниками поїздки до Японії",
    caption: "Дима з учасниками поїздки",
    wide: true,
  },
  {
    photo: "photo-group-tokyo",
    alt: "Група PointCamp на вечірній вулиці в Токіо",
    caption: "Токіо",
  },
  {
    photo: "photo-group-kyoto",
    alt: "Група PointCamp біля пагоди Ясака в Кіото",
    caption: "Кіото",
  },
];

/**
 * Who leads the group (#why): Dima with participants (wide photo) and two group photos, his role
 * and the guide's days, three figures. Text first on phones, photos first from lg.
 */
export function WhyUs() {
  return (
    <Section id="why" jp="信頼">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 lg:pr-8">
        <div className="order-2 grid grid-cols-2 gap-4 lg:order-1 lg:col-span-6">
          {GALLERY.map((item) => (
            <figure
              key={item.photo}
              className={`m-0 border border-ink bg-paper p-2 ${item.wide ? "col-span-2" : ""}`}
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
              <figcaption className="mt-2 text-sm text-muted">{item.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <Eyebrow jp="信頼">Довіра</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            Вас веде <Mark>Дима</Mark>
          </h2>
          <p className={`mt-4 ${LEAD}`}>{COPY.host}</p>

          <div className="mt-8 grid grid-cols-3 border-t border-l border-ink bg-paper">
            {STATS.map((stat) => (
              <div
                key={stat.text}
                className={`border-r border-b border-ink p-3 sm:p-6 ${stat.accent ? "bg-sakura/30" : ""}`}
              >
                <p className="m-0 text-[21px] leading-none font-extrabold tracking-tight whitespace-nowrap sm:text-4xl">
                  {stat.value}
                </p>
                <p
                  className={`mt-2 mb-0 text-[13px] leading-snug sm:text-sm ${stat.accent ? "text-ink/80" : "text-muted"}`}
                >
                  {stat.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
