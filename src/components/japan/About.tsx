import { MAX_GROUP_SIZE } from "@/lib/trip";
import { Eyebrow, H2, LEAD, Mark, Photo, Reg, Section } from "./ui";

/* ---------- Copy and data (edit here), approved by Dima on 27.12.2026 */

const REASONS: { kanji: string; title: string; text: string; tile: string }[] = [
  {
    kanji: "休",
    title: "Ви теж у відпустці",
    text: "Готелі, квитки й переїзди за програмою — на нас. До Фудзі, Кіото й Нари їдемо приватним трансфером.",
    tile: "bg-ink text-paper",
  },
  {
    kanji: "子",
    title: "Дітям теж цікаво",
    text: "Цілий день у Tokyo Disneyland. А в Нарі олені вільно гуляють парком.",
    tile: "bg-sakura text-ink",
  },
  {
    kanji: "時",
    title: "Є час для себе",
    text: "Вільний вечір у Токіо, вільний ранок в Осаці й покупки наприкінці подорожі.",
    tile: "bg-sakura/40 text-ink",
  },
  {
    kanji: "組",
    title: "Невелика група",
    text: `До ${MAX_GROUP_SIZE} гостей: сімʼї, пари й ті, хто їде без компанії.`,
    tile: "bg-paper text-ink",
  },
];

/**
 * About (#about): Japanese hospitality and the positioning («an adult trip you can bring children
 * on») in one block; it replaced «Без поспіху» and the separate Omotenashi screen (27.12.2026).
 */
export function About() {
  return (
    <Section id="about" jp="おもてなし">
      <div className="grid grid-cols-1 items-start gap-10 lg:items-stretch lg:grid-cols-12 lg:gap-12 lg:pr-8">
        <div className="lg:col-span-5">
          <Eyebrow jp="おもてなし">Омотенаші</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            Доросла подорож, у&nbsp;яку можна взяти <Mark>дітей</Mark>
          </h2>
          <p className={`mt-5 ${LEAD}`}>
            Омотенаші — це японська гостинність: про потреби гостя думають ще до того, як він скаже.
            Так ми готували й цю подорож.
          </p>

          <div className="ed-frame mt-8 p-2.5">
            <Reg />
            <Photo
              name="photo-omotenashi"
              alt="Учасники PointCamp із шеф-кухарем у японському ресторані"
              sizes="(min-width: 1024px) 460px, calc(100vw - 62px)"
              className="aspect-square"
              imgClassName="object-[50%_45%]"
            />
          </div>
        </div>

        <div className="divide-y divide-ink border-y border-ink lg:col-span-7 lg:flex lg:flex-col">
          {REASONS.map((reason) => (
            <div
              key={reason.title}
              className="flex items-start gap-4 py-6 sm:gap-5 sm:py-7 lg:flex-1 lg:items-center lg:gap-7"
            >
              <span
                lang="ja"
                aria-hidden="true"
                className={`flex size-12 flex-none items-center justify-center border border-ink font-jp text-2xl font-bold sm:size-14 lg:size-20 lg:text-4xl ${reason.tile}`}
              >
                {reason.kanji}
              </span>
              <div>
                <h3 className="m-0 text-xl font-bold sm:text-2xl lg:text-[28px]">{reason.title}</h3>
                <p className="mt-1.5 mb-0 text-base text-muted lg:mt-2 lg:text-lg">{reason.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
