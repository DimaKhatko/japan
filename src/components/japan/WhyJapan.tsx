import { Eyebrow, H2, Mark, Photo, Reg, Section } from "./ui";

/* ---------- Copy and data (edit here) */

const REASONS: { kanji: string; title: string; text: string; tile: string }[] = [
  {
    kanji: "安",
    title: "Безпека",
    text: "Країна, де довіра є основою життя.",
    tile: "bg-ink text-paper",
  },
  {
    kanji: "質",
    title: "Передбачувана якість",
    text: "Високий рівень сервісу в кожній деталі.",
    tile: "bg-sakura text-ink",
  },
  {
    kanji: "心",
    title: "Глибина культури",
    text: "Кожна поїздка відкриває нові грані.",
    tile: "bg-paper text-ink",
  },
];

/**
 * Why Japan (#why-japan): heading with the «7/10» stat card on the left, three reasons as
 * hairline rows with kanji tiles on the right; then the omotenashi block (tall framed
 * photo + copy) inside the same section rhythm.
 */
export function WhyJapan() {
  return (
    <>
      <Section id="why-japan" jp="日本">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:pr-8">
          <div className="lg:col-span-5">
            <Eyebrow jp="日本">Чому Японія</Eyebrow>
            <h2 className={`mt-3 ${H2}`}>Японія — країна, куди хочеться повернутися</h2>

            <div className="ed-frame mt-8 p-7">
              <Reg />
              <p className="m-0 text-6xl leading-none font-extrabold sm:text-7xl">
                <Mark>7/10</Mark>
              </p>
              <p className="mt-4 mb-0 text-sm leading-relaxed text-muted sm:text-base">
                мандрівників відвідують Японію вдруге та більше. Це один із найвищих показників у
                світі.
              </p>
            </div>
          </div>

          <div className="divide-y divide-ink border-y border-ink lg:col-span-7">
            {REASONS.map((reason) => (
              <div
                key={reason.title}
                className="flex items-start gap-5 px-3 py-7 transition-colors hover:bg-sakura/20"
              >
                <span
                  lang="ja"
                  aria-hidden="true"
                  className={`flex size-14 flex-none items-center justify-center border border-ink font-jp text-2xl font-bold ${reason.tile}`}
                >
                  {reason.kanji}
                </span>
                <div>
                  <h3 className="m-0 text-xl font-bold sm:text-2xl">{reason.title}</h3>
                  <p className="mt-1.5 mb-0 text-sm text-muted sm:text-base">{reason.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="omotenashi" jp="おもてなし">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:pr-8">
          <div className="lg:col-span-5">
            <div className="ed-frame p-2.5">
              <Reg />
              <div className="relative">
                <Photo
                  name="photo-omotenashi"
                  alt="Учасники PointCamp із шеф-кухарем у японському ресторані"
                  sizes="(min-width: 1024px) 460px, calc(100vw - 62px)"
                  className="aspect-[4/5]"
                />
                <span className="absolute right-3 bottom-3 bg-ink px-3 py-1.5 font-mono text-[10px] tracking-widest text-paper uppercase">
                  Філософія сервісу
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow jp="おもてなし">Omotenashi</Eyebrow>
            <h2 className="mt-3 mb-0 text-4xl leading-[0.98] font-extrabold tracking-[-0.025em] sm:text-6xl">
              <Mark>Омотенаші</Mark>
            </h2>
            <p className="mt-6 mb-0 text-lg leading-snug font-medium sm:text-2xl">
              Це японська філософія гостинності: передбачити потреби гостя ще до того, як він про
              них подумає.
            </p>
            <p className="mt-5 mb-0 text-base leading-relaxed text-muted sm:text-lg">
              В основі омотенаші — щирість, яка не чекає на винагороду. Тому в Японії не прийнято
              залишати чайові: уважний сервіс уже є частиною культури.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
