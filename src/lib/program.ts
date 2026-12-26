/**
 * Route and day-by-day programme, from «Семейная Япония 1–10.04.2027: контекст для лендинга»
 * (25.12.2026, route approved by Dima). Edit only here: Route.tsx and Program.tsx render it.
 * Place names in Cyrillic, Latin only for brands. Day 5 may still change to Kamakura (Dima
 * decides after the bus quote). Not on the page on purpose: a night at Fuji, Shizuoka, Kiso,
 * Fushimi Inari, Kinkaku-ji, Chureito, Universal Studios.
 */

import { hasPhoto, placePhoto } from "./responsive";

export type CityId = "tokyo" | "fuji" | "osaka" | "nara" | "kyoto";

export type RouteStop = {
  id: CityId;
  name: string;
  /** Latin label for the mini map and the preview caption. */
  en: string;
  /** true = we sleep here; false = a day trip from the base. */
  base: boolean;
  /** Short role shown on the row. */
  role: string;
  days: string;
  text: string;
  /** Photos of the open row (src/assets/japan); the first one is also the floating preview. */
  gallery: RoutePhoto[];
};

export type RoutePhoto = { photo: string; alt: string; caption: string };

/** Stock photos of places that are already in the repo, before our own ones. */
function gallery(places: RoutePhoto[], own: RoutePhoto[]): RoutePhoto[] {
  return [...places.filter((item) => hasPhoto(item.photo)), ...own];
}

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: "tokyo",
    name: "Токіо",
    en: "Tokyo",
    base: true,
    role: "База · 6 ночей",
    days: "1–6 і 9–10 квітня",
    text: "Живемо в Сінагаві. Звідси їздимо на Сібую, в Асакусу й Акіхабару, у teamLab Planets і Tokyo Disneyland. Сюди ж повертаємося в останній вечір.",
    gallery: gallery(
      [
        {
          photo: "photo-loc-shibuya",
          alt: "Перехрестя Сібуя ввечері, вигляд згори",
          caption: "Сібуя",
        },
        {
          photo: "photo-loc-meiji",
          alt: "Деревʼяні торії святилища Мейдзі серед дерев",
          caption: "Мейдзі",
        },
        {
          photo: "photo-loc-shibuya-sky",
          alt: "Оглядовий майданчик Shibuya Sky над Токіо",
          caption: "Shibuya Sky",
        },
      ],
      [
        {
          photo: "photo-shibuya-group",
          alt: "Група PointCamp із прапором Японії на перехресті Сібуя",
          caption: "Наша група на Сібуї",
        },
      ],
    ),
  },
  {
    id: "fuji",
    name: "Фудзі",
    en: "Fuji",
    base: false,
    role: "На день · свій автобус",
    days: "5 квітня",
    text: "Джерела Осіно-Хаккай, озеро Кавагутіко й село Сайко. Канатна дорога і вид на Фудзі — якщо дозволить погода.",
    gallery: gallery(
      [
        {
          photo: "photo-loc-oshino",
          alt: "Ставок і старі будинки в Осіно-Хаккай",
          caption: "Осіно-Хаккай",
        },
        {
          photo: "photo-loc-kawaguchiko",
          alt: "Озеро Кавагутіко вранці",
          caption: "Кавагутіко",
        },
      ],
      [
        {
          photo: "photo-fuji-window",
          alt: "Засніжена вершина Фудзі, фото з вікна",
          caption: "Фудзі з вікна",
        },
      ],
    ),
  },
  {
    id: "osaka",
    name: "Осака",
    en: "Osaka",
    base: true,
    role: "База · 3 ночі",
    days: "6–9 квітня",
    text: "Живемо в районі Умеда. Нара й Кіото звідси зовсім близько, тож валізи більше не збираємо. Останній ранок в Осаці вільний.",
    gallery: gallery(
      [
        {
          photo: "photo-loc-osaka",
          alt: "Хмарочоси Осаки, вигляд з району Умеда",
          caption: "Вигляд з Умеди",
        },
      ],
      [
        {
          photo: "photo-osaka-evening",
          alt: "Група PointCamp на вечірній набережній в Осаці",
          caption: "Наша група в Осаці",
        },
      ],
    ),
  },
  {
    id: "nara",
    name: "Нара",
    en: "Nara",
    base: false,
    role: "На день · поїзд",
    days: "6 квітня",
    text: "Спільний обід, храм Тодай-дзі та олені, які вільно гуляють парком.",
    gallery: gallery(
      [
        {
          photo: "photo-loc-todaiji",
          alt: "Великий зал храму Тодай-дзі в Нарі",
          caption: "Тодай-дзі",
        },
        {
          photo: "photo-loc-nara-deer",
          alt: "Олень перед брамою храму в Нарі",
          caption: "Парк Нари",
        },
      ],
      [
        {
          photo: "photo-nara-deer",
          alt: "Олень у парку Нари серед учасників поїздки",
          caption: "Наша група в Нарі",
        },
      ],
    ),
  },
  {
    id: "kyoto",
    name: "Кіото",
    en: "Kyoto",
    base: false,
    role: "Два дні з Осаки",
    days: "7 і 8 квітня",
    text: "Перший день — храми зі своїм автобусом і гідом: Дайго-дзі, Стежка філософа, Срібний павільйон. Другий — тиха Оку-Сага й чайна церемонія.",
    gallery: gallery(
      [
        {
          photo: "photo-loc-daigoji",
          alt: "Червоний місток над ставком у храмі Дайго-дзі",
          caption: "Дайго-дзі",
        },
        {
          photo: "photo-loc-ginkakuji",
          alt: "Срібний павільйон і сад навколо ставка",
          caption: "Срібний павільйон",
        },
      ],
      [
        {
          photo: "photo-kyoto-pagoda",
          alt: "Пагода Ясака в Кіото ввечері",
          caption: "Пагода Ясака",
        },
      ],
    ),
  },
];

export type ProgramDay = {
  /** Label on the rail above the card. */
  date: string;
  /** Places of the day; the first one lights up in the place pills. Empty = not in Japan yet. */
  cities: CityId[];
  title: string;
  /** How we travel, and «гід» on the guide's days. */
  how: string;
  points: string[];
  /** Our own photo, or a kanji plate where there is no photo of the place yet. */
  photo: string | null;
  kanji?: string;
  alt: string;
};

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    date: "31 березня, ср",
    cities: [],
    title: "Виліт з Європи",
    how: "Літак",
    points: ["Щоб 1 квітня бути в Токіо, вилітаєте напередодні", "Рейс допоможемо обрати"],
    photo: "photo-departure",
    alt: "Учасниці PointCamp в аеропорту перед вильотом",
  },
  {
    date: "1 квітня, чт",
    cities: ["tokyo"],
    title: "Приліт і Сінагава",
    how: "Поїзд з аеропорту",
    points: [
      "Картка Suica на метро й поїзди",
      "Заселення в районі Сінагава",
      "Коротка вечірня прогулянка",
    ],
    photo: "photo-arrival",
    alt: "Група PointCamp із валізами на вокзалі в Японії",
  },
  {
    date: "2 квітня, пт",
    cities: ["tokyo"],
    title: "teamLab, Харадзюку й Сібуя",
    how: "Метро · з гідом",
    points: [
      "Зранку — інсталяції teamLab Planets",
      "Святилище Мейдзі й Харадзюку",
      "Перехрестя Сібуя і майданчик Shibuya Sky",
      "Спільні суші в Sushizanmai",
    ],
    photo: "photo-teamlab-lamps",
    alt: "Учасники PointCamp серед ламп в інсталяції teamLab",
  },
  {
    date: "3 квітня, сб",
    cities: ["tokyo"],
    title: "Асакуса, Уено й Акіхабара",
    how: "Метро · з гідом",
    points: ["Асакуса: старий Токіо", "Парк Уено", "Акіхабара: аніме, манга й ігри"],
    ...placePhoto(
      { photo: "photo-loc-asakusa", alt: "Брама Камінарімон із червоним ліхтарем в Асакусі" },
      {
        photo: "photo-akihabara-group",
        alt: "Група PointCamp біля станції Акіхабара",
      },
    ),
  },
  {
    date: "4 квітня, нд",
    cities: ["tokyo"],
    title: "Tokyo Disneyland",
    how: "Поїзд",
    points: ["Цілий день у парку", "Квитки входять у вартість"],
    ...placePhoto(
      { photo: "photo-loc-disneyland", alt: "Замок Tokyo Disneyland на заході сонця" },
      {
        photo: null,
        kanji: "夢",
        alt: "Tokyo Disneyland",
      },
    ),
  },
  {
    date: "5 квітня, пн",
    cities: ["fuji"],
    title: "День біля Фудзі",
    how: "Свій автобус",
    points: [
      "Джерела Осіно-Хаккай",
      "Озеро Кавагутіко й село Сайко",
      "Спільний обід",
      "Канатна дорога і вид на Фудзі — якщо дозволить погода",
    ],
    ...placePhoto(
      { photo: "photo-loc-oshino", alt: "Ставок і старі будинки в Осіно-Хаккай" },
      {
        photo: "photo-fuji-window",
        alt: "Засніжена вершина Фудзі, фото з вікна",
      },
    ),
  },
  {
    date: "6 квітня, вт",
    cities: ["nara", "osaka"],
    title: "Осака й Нара",
    how: "Сінкансен і поїзд",
    points: [
      "Зранку до Осаки, валізи їдуть окремо",
      "Спільний обід у Нарі",
      "Храм Тодай-дзі",
      "Олені, які вільно гуляють парком",
    ],
    photo: "photo-nara-todaiji",
    alt: "Група PointCamp біля храму Тодай-дзі в Нарі",
  },
  {
    date: "7 квітня, ср",
    cities: ["kyoto"],
    title: "Храми Кіото",
    how: "Свій автобус · з гідом",
    points: [
      "Храм Дайго-дзі",
      "Стежка філософа",
      "Срібний павільйон",
      "Кійомідзу-дера і Гіон — якщо вистачить часу",
    ],
    ...placePhoto(
      { photo: "photo-loc-ginkakuji", alt: "Срібний павільйон і сад навколо ставка" },
      {
        photo: "photo-kyoto-pagoda",
        alt: "Пагода Ясака в Кіото ввечері",
      },
    ),
  },
  {
    date: "8 квітня, чт",
    cities: ["kyoto"],
    title: "Оку-Сага і чайна церемонія",
    how: "Поїзд",
    points: ["Тиха околиця Кіото", "Храми Отагі й Адасіно", "Чайна церемонія"],
    ...placePhoto(
      { photo: "photo-loc-otagi", alt: "Камʼяні статуї храму Отагі в Кіото" },
      {
        photo: null,
        kanji: "茶",
        alt: "Чайна церемонія в Кіото",
      },
    ),
  },
  {
    date: "9 квітня, пт",
    cities: ["osaka", "tokyo"],
    title: "Повернення до Токіо",
    how: "Сінкансен",
    points: ["Вільний ранок в Осаці", "Дорога до Токіо", "Час на покупки", "Прощальна вечеря"],
    photo: "photo-shinkansen",
    alt: "Сінкансен біля платформи",
  },
  {
    date: "10 квітня, сб",
    cities: ["tokyo"],
    title: "Дорога додому",
    how: "Поїзд в аеропорт",
    points: ["Виселяємося з готелю", "Їдемо до аеропорту"],
    photo: "photo-luggage",
    alt: "Учасники PointCamp із валізами на вокзалі",
  },
];
