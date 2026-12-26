import { hasPhoto, placePhoto } from "@/lib/responsive";
import { Eyebrow, H2, LEAD, Mark, Photo, Section } from "./ui";

/* ---------- Copy and data (edit here): only what is in the programme */

type Tile = {
  caption: string;
  photo?: string;
  /** Vertical crop for the phone strip. */
  tall?: string;
  alt: string;
  kanji?: string;
  /** Place in the 4-column grid (md+). */
  area: string;
};

/** Until the stock photos are in the repo the grid keeps its former eleven tiles. */
const PLACES = hasPhoto("photo-loc-kawaguchiko");
const place = (tile: Omit<Tile, "area">): Tile[] => (PLACES ? [{ ...tile, area: "" }] : []);

const TILES: Tile[] = [
  {
    caption: "Перехрестя Сібуя",
    photo: "photo-shibuya-group",
    alt: "Група PointCamp із прапором Японії на перехресті Сібуя",
    area: "md:col-span-2 md:row-span-2",
  },
  {
    caption: "Tokyo Disneyland",
    ...placePhoto(
      {
        photo: "photo-loc-disneyland",
        tall: "photo-loc-disneyland-tall",
        alt: "Замок Tokyo Disneyland",
      },
      { kanji: "夢", alt: "Tokyo Disneyland" },
    ),
    area: "",
  },
  ...place({
    caption: "Асакуса, старий Токіо",
    photo: "photo-loc-asakusa",
    tall: "photo-loc-asakusa-tall",
    alt: "Храм Сенсо-дзі в Асакусі",
  }),
  {
    caption: "teamLab Planets",
    photo: "photo-teamlab-lamps",
    tall: "photo-teamlab-tall",
    alt: "Учасники серед ламп в інсталяції teamLab",
    area: "",
  },
  {
    caption: "Акіхабара: аніме й ігри",
    photo: "photo-akihabara-group",
    tall: "photo-akihabara-tall",
    alt: "Група біля станції Акіхабара",
    area: "",
  },
  {
    caption: "Спільні суші",
    photo: "photo-sushi",
    tall: "photo-sushi-tall",
    alt: "Учасниці поїздки за обідом із суші",
    area: "",
  },
  {
    caption: "Олені в Нарі",
    photo: "photo-nara-deer",
    tall: "photo-nara-deer-tall",
    alt: "Олень у парку Нари серед учасників поїздки",
    area: "md:col-span-2",
  },
  {
    caption: "Чайна церемонія",
    ...placePhoto(
      {
        photo: "photo-loc-tea",
        tall: "photo-loc-tea-tall",
        alt: "Чаша зеленого чаю матча",
      },
      { kanji: "茶", alt: "Чайна церемонія" },
    ),
    area: "",
  },
  ...place({
    caption: "Храм Дайго-дзі в Кіото",
    photo: "photo-loc-daigoji",
    tall: "photo-loc-daigoji",
    alt: "Павільйон і червоний місток над ставком у храмі Дайго-дзі",
  }),
  {
    caption: "Сінкансен",
    photo: "photo-shinkansen",
    tall: "photo-shinkansen-tall",
    alt: "Потяг Сінкансен біля платформи",
    area: "",
  },
  {
    caption: "Токіо з висоти",
    photo: "photo-moment-01",
    alt: "Учасниці PointCamp на оглядовому майданчику над Токіо",
    area: "",
  },
  ...place({
    caption: "Статуї храму Отагі",
    photo: "photo-loc-otagi",
    tall: "photo-loc-otagi-tall",
    alt: "Камʼяні статуї храму Отагі в Кіото",
  }),
  {
    caption: "Фудзі, якщо дозволить погода",
    ...placePhoto(
      {
        photo: "photo-loc-kawaguchiko",
        tall: "photo-loc-kawaguchiko-tall",
        alt: "Озеро Кавагутіко і гора Фудзі",
      },
      { photo: "photo-fuji-window", alt: "Засніжена вершина Фудзі, фото з вікна" },
    ),
    area: PLACES ? "md:col-span-2" : "",
  },
  {
    caption: "Час на покупки",
    photo: "photo-shopping",
    tall: "photo-shopping-tall",
    alt: "Учасниці поїздки з покупками на Сібуї",
    area: "md:col-span-2",
  },
];

/**
 * What awaits (#highlights), right after the hero: the desire block of the summer Japan landing
 * (it took over the photos of the former «Моменти» filmstrip). From md a 4-column photo grid,
 * below it one swipe strip of tall cards. Photos are not clickable, so they never react to the
 * pointer.
 */
export function Highlights() {
  return (
    <Section id="highlights" jp="写真">
      <div className="lg:pr-8">
        <Eyebrow jp="写真">Місця й моменти</Eyebrow>
        <h2 className={`mt-3 ${H2}`}>
          Що чекає в <Mark>Японії</Mark>
        </h2>
        <p className={`mt-4 max-w-2xl ${LEAD}`}>
          Ви бачите Японію, про яку мріяли, а дитина — свою: Disneyland, teamLab і оленів у Нарі.
        </p>

        <div
          role="region"
          aria-label="Фото місць і наших поїздок, гортайте вбік"
          tabIndex={0}
          className="ed-noscroll -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-12 md:grid md:auto-rows-[200px] md:grid-cols-4 md:overflow-visible md:px-0 lg:auto-rows-[230px]"
        >
          {TILES.map((tile) => (
            <figure
              key={tile.caption}
              className={`relative m-0 aspect-[10/16] w-[62vw] max-w-[270px] flex-none snap-start border border-ink md:aspect-auto md:w-auto md:max-w-none ${tile.area}`}
            >
              <Photo
                name={tile.photo ?? null}
                tall={tile.tall}
                kanji={tile.kanji}
                alt={tile.alt}
                sizes={
                  tile.area.includes("col-span-2")
                    ? "(min-width: 768px) 50vw, 270px"
                    : "(min-width: 768px) 25vw, 270px"
                }
                className="h-full"
              />
              <figcaption className="absolute right-3 bottom-3 left-3 flex">
                <span className="border border-ink bg-paper px-2.5 py-1.5 text-sm leading-tight font-semibold">
                  {tile.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
