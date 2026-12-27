import { Eyebrow, H2, LEAD, Mark, Photo, Section } from "./ui";

/* ---------- Copy and data (edit here) */

/** Approved by Dima on 27.12.2026. */
const STORY = [
  "Я Діма Хатько, засновник PointCamp. З 2011 року ми організовуємо дитячі кемпи й подорожі. А Японію за цей час дуже полюбили.",
  "Під час кожного набору батьки питають: «А можна з вами?» У дитячі поїздки ми їх не беремо: без батьків дитина отримує зовсім інший досвід. Тому ми зробили окрему подорож для дорослих. У неї можна взяти дітей, поїхати вдвох або без компанії.",
  "Ви побачите Японію в стилі PointCamp, де продумані навіть дрібниці. Не лякайтеся, це не піонерський табір: шикувань і відбою не буде.",
];

/** 2011 and 51 are in the hero, the group size in About: not repeated here. */
const STATS: { value: string; text: string; accent?: boolean }[] = [
  { value: "3 дні", text: "з місцевим гідом", accent: true },
  { value: "3 групи", text: "провели в Японії у 2026 році" },
  { value: "6000+", text: "учасників у наших кемпах і подорожах" },
];

const GALLERY: { photo: string; alt: string; caption: string; wide?: boolean; low?: boolean }[] = [
  {
    photo: "photo-dima-group",
    alt: "Діма Хатько, засновник PointCamp, з учасниками поїздки до Японії",
    caption: "Діма з учасниками поїздки",
    wide: true,
  },
  {
    photo: "photo-nara-todaiji",
    alt: "Група PointCamp біля храму Тодай-дзі в Нарі",
    caption: "Наша група в Нарі",
    wide: true,
    low: true,
  },
];

/**
 * Who leads the group (#why): Dima with participants (wide photo) and two group photos, why
 * PointCamp made this trip, three figures. Text first on phones, photos first from lg.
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
                className={
                  item.low ? "aspect-[2/1]" : item.wide ? "aspect-[16/10]" : "aspect-square"
                }
                imgClassName={item.low ? "object-[50%_60%]" : item.wide ? "object-[50%_12%]" : ""}
              />
              <figcaption className="mt-2 text-sm text-muted">{item.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6">
          <Eyebrow jp="信頼">Хто ми</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            Чому ми взялися за <Mark>сімейні подорожі</Mark>
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {STORY.map((text) => (
              <p key={text} className={`${LEAD} text-pretty!`}>
                {text}
              </p>
            ))}
          </div>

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
