/**
 * Route and day-by-day programme, from «Семейная Япония 1–10.04.2027: контекст для лендинга»
 * (25.12.2026), days, cards and city texts approved by Dima on 27.12.2026. Edit only here: Route.tsx and Program.tsx render it.
 * Place names in Cyrillic, Latin only for brands. teamLab has no day yet, so it is not on the page; luggage
 * forwarding is not mentioned either (Dima, 27.12.2026). Not on the page on purpose: a night at Fuji, Shizuoka, Kiso,
 * Fushimi Inari, Kinkaku-ji, Chureito, Universal Studios.
 */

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

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: "tokyo",
    name: "Токіо",
    en: "Tokyo",
    base: true,
    role: "6 ночей",
    days: "1–6 і 9–10 квітня",
    text: "Живемо в Сінагаві. Звідси їздимо на Сібую, в Асакусу, на Акіхабару й у Tokyo Disneyland. Сюди ж повертаємося в останній вечір.",
    gallery: [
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
      {
        photo: "photo-shibuya-group",
        alt: "Група PointCamp із прапором Японії на перехресті Сібуя",
        caption: "Наша група на Сібуї",
      },
    ],
  },
  {
    id: "fuji",
    name: "Фудзі",
    en: "Fuji",
    base: false,
    role: "На день · приватний трансфер",
    days: "5 квітня",
    text: "Джерела Осіно-Хаккай, озеро Кавагутіко й спільний обід. Канатна дорога і вид на Фудзі — якщо дозволить погода.",
    gallery: [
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
  },
  {
    id: "osaka",
    name: "Осака",
    en: "Osaka",
    base: true,
    role: "3 ночі",
    days: "6–9 квітня",
    text: "Живемо в районі Умеда. У перший день — парк біля замку Осаки й вечірній Дотонборі. Останній ранок вільний.",
    gallery: [
      {
        photo: "photo-loc-osaka",
        alt: "Хмарочоси Осаки, вигляд з району Умеда",
        caption: "Вигляд з Умеди",
      },
      {
        photo: "photo-loc-dotonbori",
        alt: "Вечірній Дотонборі в Осаці, яскраві вивіски й люди",
        caption: "Дотонборі",
      },
      {
        photo: "photo-osaka-evening",
        alt: "Група PointCamp на вечірній набережній в Осаці",
        caption: "Наша група в Осаці",
      },
    ],
  },
  {
    id: "kyoto",
    name: "Кіото",
    en: "Kyoto",
    base: false,
    role: "На день · приватний трансфер",
    days: "7 квітня",
    text: "День із гідом: Срібний павільйон, Стежка філософа, чайна церемонія, храм Кійомідзу-дера й вулички Гіону.",
    gallery: [
      {
        photo: "photo-loc-ginkakuji",
        alt: "Срібний павільйон і сад навколо ставка",
        caption: "Срібний павільйон",
      },
      {
        photo: "photo-loc-kiyomizu",
        alt: "Брама храму Кійомідзу-дера й краєвид Кіото",
        caption: "Кійомідзу-дера",
      },
      {
        photo: "photo-loc-gion",
        alt: "Вуличка Гіону з червоними ліхтарями й жінкою в кімоно",
        caption: "Гіон",
      },
    ],
  },
  {
    id: "nara",
    name: "Нара",
    en: "Nara",
    base: false,
    role: "На день · приватний трансфер",
    days: "8 квітня",
    text: "Олені, які вільно гуляють парком, храм Тодай-дзі та спільний обід. Дорогою назад — храм Дайго-дзі.",
    gallery: [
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
      {
        photo: "photo-nara-deer",
        alt: "Олень у парку Нари серед учасників поїздки",
        caption: "Наша група в Нарі",
      },
      {
        photo: "photo-loc-daigoji",
        alt: "Червоний місток над ставком у храмі Дайго-дзі",
        caption: "Дайго-дзі",
      },
    ],
  },
];

export type ProgramDay = {
  /** Label on the rail above the card. */
  date: string;
  /** Places of the day; in order. Empty = not in Japan yet. */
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
    points: ["Щоб 1 квітня бути в Токіо, вилітаєте напередодні", "Рейс обираєте самі"],
    photo: "photo-departure",
    alt: "Учасниці PointCamp в аеропорту перед вильотом",
  },
  {
    date: "1 квітня, чт",
    cities: ["tokyo"],
    title: "Приліт і Сінагава",
    how: "Зустріч увечері",
    points: [
      "Увечері зустрічаємося в готелі в Сінагаві",
      "З аеропорту їдете самостійно, дорога не входить у вартість",
      "Картка Suica на метро й поїзди",
      "Коротка вечірня прогулянка",
    ],
    photo: "photo-arrival",
    alt: "Група PointCamp на вокзалі в Японії",
  },
  {
    date: "2 квітня, пт",
    cities: ["tokyo"],
    title: "Мейдзі, Харадзюку й Сібуя",
    how: "Метро · з гідом",
    points: [
      "Святилище Мейдзі серед лісу",
      "Харадзюку",
      "Перехрестя Сібуя й оглядовий майданчик Shibuya Sky",
      "Спільні суші в Sushizanmai",
    ],
    photo: "photo-loc-shibuya-day",
    alt: "Люди на перехресті Сібуя вдень",
  },
  {
    date: "3 квітня, сб",
    cities: ["tokyo"],
    title: "Асакуса, Уено й Акіхабара",
    how: "Метро · з гідом",
    points: [
      "Асакуса: старий Токіо",
      "Парк Уено",
      "Акіхабара: аніме, манга й ігри",
      "Вільний вечір",
    ],
    photo: "photo-loc-akihabara",
    alt: "Вулиця Акіхабари вдень, будинки з яскравими вивісками",
  },
  {
    date: "4 квітня, нд",
    cities: ["tokyo"],
    title: "Tokyo Disneyland",
    how: "Поїзд",
    points: ["Цілий день у парку", "Квитки входять у вартість"],
    photo: "photo-loc-disneyland-card",
    alt: "Замок Tokyo Disneyland на заході сонця",
  },
  {
    date: "5 квітня, пн",
    cities: ["fuji"],
    title: "День біля Фудзі",
    how: "Приватний трансфер",
    points: [
      "Джерела Осіно-Хаккай",
      "Озеро Кавагутіко",
      "Спільний обід",
      "Канатна дорога і вид на Фудзі — якщо дозволить погода",
    ],
    photo: "photo-loc-oshino",
    alt: "Ставок і старі будинки в Осіно-Хаккай",
  },
  {
    date: "6 квітня, вт",
    cities: ["osaka"],
    title: "Осака",
    how: "Сінкансен",
    points: ["Зранку їдемо до Осаки", "Парк біля замку Осаки", "Вечірній Дотонборі"],
    photo: "photo-loc-dotonbori-dusk",
    alt: "Вивіски й люди на Дотонборі в сутінках",
  },
  {
    date: "7 квітня, ср",
    cities: ["kyoto"],
    title: "День у Кіото",
    how: "Приватний трансфер · з гідом",
    points: [
      "Срібний павільйон і Стежка філософа",
      "Чайна церемонія",
      "Храм Кійомідзу-дера",
      "Вулички Гіону",
    ],
    photo: "photo-loc-ginkakuji",
    alt: "Срібний павільйон і сад навколо ставка",
  },
  {
    date: "8 квітня, чт",
    cities: ["nara", "kyoto"],
    title: "Нара й Дайго-дзі",
    how: "Приватний трансфер",
    points: [
      "Олені, які вільно гуляють парком",
      "Храм Тодай-дзі",
      "Спільний обід у Нарі",
      "Храм Дайго-дзі",
    ],
    photo: "photo-loc-nara-deer",
    alt: "Олень перед брамою храму в Нарі",
  },
  {
    date: "9 квітня, пт",
    cities: ["osaka", "tokyo"],
    title: "Повернення до Токіо",
    how: "Сінкансен",
    points: [
      "Вільний ранок в Осаці",
      "Вільний час у Токіо: покупки на Гіндзі або улюблені місця",
      "Прощальна вечеря",
    ],
    photo: "photo-shinkansen-card",
    alt: "Сінкансен біля платформи",
  },
  {
    date: "10 квітня, сб",
    cities: ["tokyo"],
    title: "Дорога додому",
    how: "Виліт",
    points: ["Виселяємося з готелю", "До аеропорту їдете самостійно, на свій рейс"],
    photo: "photo-luggage",
    alt: "Учасники PointCamp на вокзалі",
  },
];
