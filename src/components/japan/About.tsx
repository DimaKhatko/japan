import { MAX_GROUP_SIZE } from "@/lib/trip";
import { Eyebrow, H2, LEAD, Mark, Reg, Section } from "./ui";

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
 * About (#about): the positioning («an adult trip you can bring children on»), the «2 готелі»
 * card and four comfort facts as hairline rows with kanji tiles. Dates, price and route are not
 * repeated here: they are in the hero and in their own sections (each fact once, rule of the
 * summer Japan landing).
 */
export function About() {
  return (
    <Section id="about" jp="はじめに">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12 lg:pr-8">
        <div className="lg:col-span-5">
          <Eyebrow jp="はじめに">Без поспіху</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            Доросла подорож, у яку можна взяти <Mark>дітей</Mark>
          </h2>
          <p className={`mt-5 ${LEAD}`}>Готелі, переїзди, квитки й валізи — на нас.</p>

          <div className="ed-frame mt-8 p-6 sm:p-7">
            <Reg />
            <p className="m-0 text-5xl leading-none font-extrabold sm:text-6xl">2 готелі</p>
            <p className="mt-4 mb-0 text-base leading-relaxed text-muted">
              на девʼять ночей. Розкладаєте речі в Токіо, потім в Осаці, а Фудзі, Нару й Кіото
              дивитеся налегке.
            </p>
          </div>
        </div>

        <div className="divide-y divide-ink border-y border-ink lg:col-span-7">
          {REASONS.map((reason) => (
            <div key={reason.title} className="flex items-start gap-4 py-6 sm:gap-5 sm:py-7">
              <span
                lang="ja"
                aria-hidden="true"
                className={`flex size-12 flex-none items-center justify-center border border-ink font-jp text-2xl font-bold sm:size-14 ${reason.tile}`}
              >
                {reason.kanji}
              </span>
              <div>
                <h3 className="m-0 text-xl font-bold sm:text-2xl">{reason.title}</h3>
                <p className="mt-1.5 mb-0 text-base text-muted">{reason.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
