import { MAX_GROUP_SIZE } from "@/lib/trip";
import { Eyebrow, H2, Mark, Photo, Reg, Section } from "./ui";

/* ---------- Copy and data (edit here) */

const REASONS: { kanji: string; title: string; text: string; tile: string }[] = [
  {
    kanji: "荷",
    title: "Валізи їдуть окремо",
    text: "Між Токіо й Осакою їх везе служба доставки. Ви сідаєте в сінкансен із рюкзаком.",
    tile: "bg-ink text-paper",
  },
  {
    kanji: "車",
    title: "Свій автобус на два дні",
    text: "До Фудзі та до храмів Кіото їдемо без пересадок.",
    tile: "bg-sakura text-ink",
  },
  {
    kanji: "組",
    title: "Невелика група",
    text: `Від 12 до ${MAX_GROUP_SIZE} гостей. Легко познайомитися, і на жодній станції ніхто не губиться.`,
    tile: "bg-sakura/40 text-ink",
  },
  {
    kanji: "子",
    title: "Дітям теж цікаво",
    text: "Tokyo Disneyland на цілий день, teamLab Planets і олені в Нарі.",
    tile: "bg-paper text-ink",
  },
];

/**
 * Why Japan with us (#why-japan): heading with the «2 готелі» card on the left, four comfort
 * facts of this trip as hairline rows with kanji tiles on the right (they replaced the generic
 * reasons and the unsourced «7/10» on 26.12.2026); then the omotenashi block.
 */
export function WhyJapan() {
  return (
    <>
      <Section id="why-japan" jp="日本">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:pr-8">
          <div className="lg:col-span-5">
            <Eyebrow jp="日本">Комфорт</Eyebrow>
            <h2 className={`mt-3 ${H2}`}>Перша Японія без поспіху</h2>

            <div className="ed-frame mt-8 p-7">
              <Reg />
              <p className="m-0 text-5xl leading-none font-extrabold sm:text-6xl">
                <Mark>2 готелі</Mark>
              </p>
              <p className="mt-4 mb-0 text-sm leading-relaxed text-muted sm:text-base">
                на девʼять ночей. Розкладаєте речі в Токіо, потім в Осаці, а Фудзі, Нару й Кіото
                дивитеся налегке.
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
                <span className="absolute right-3 bottom-3 bg-ink px-3 py-1.5 font-mono text-[11px] tracking-wider text-paper uppercase">
                  Філософія сервісу
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow jp="おもてなし">Гостинність</Eyebrow>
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
