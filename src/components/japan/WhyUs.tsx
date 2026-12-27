import { Crane } from "./Crane";
import { Eyebrow, H2, LEAD, Mark, Photo, Section } from "./ui";

/* ---------- Copy and data (edit here) */

/** Approved by Dima on 27.12.2026. */
const STORY = [
  "Я Діма Хатько, засновник PointCamp. З 2011 року ми організовуємо дитячі кемпи й подорожі. А Японію за цей час дуже полюбили.",
  "Під час кожного набору батьки питають: «А можна з вами?» У дитячі поїздки ми їх не беремо: без батьків дитина отримує зовсім інший досвід. Тому ми зробили окрему подорож для дорослих. У неї можна взяти дітей, поїхати вдвох або без компанії.",
  "Ви побачите Японію в стилі PointCamp, де продумані навіть дрібниці. Не лякайтеся, це не піонерський табір: шикувань і відбою не буде.",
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
 * Who we are (#why): Dima with participants, a group photo, why PointCamp made this trip, and a
 * paper crane for luck (Dima, 27.12.2026, instead of the three figures). Text first on phones,
 * photos first from lg.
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

          <div className="mt-8 flex items-end gap-5 sm:gap-6">
            <Crane className="w-[132px] flex-none sm:w-[168px] lg:w-[200px]" />
            <Eyebrow jp="折り鶴">На удачу</Eyebrow>
          </div>
        </div>
      </div>
    </Section>
  );
}
