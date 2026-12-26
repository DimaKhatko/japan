/**
 * Route and day-by-day programme, from «Семейная Япония 1–10.04.2027: контекст для лендинга»
 * (25.12.2026, route approved by Dima). Edit only here: Route.tsx and Program.tsx render it.
 * Place names in Cyrillic, Latin only for brands. Day 5 may still change to Kamakura (Dima
 * decides after the bus quote). Not on the page on purpose: a night at Fuji, Shizuoka, Kiso,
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
  /** Preview photo (src/assets/japan). */
  photo: string;
  alt: string;
  /** Position on the 320×180 mini map. */
  node: { x: number; y: number; labelDx: number; labelDy: number };
};

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: "tokyo",
    name: "Токіо",
    en: "Tokyo",
    base: true,
    role: "База · 6 ночей",
    days: "1–6 і 9–10 квітня",
    text: "Живемо в Сінагаві. Звідси їздимо на Сібую, в Асакусу й Акіхабару, у teamLab Planets і Tokyo Disneyland. Сюди ж повертаємося в останній вечір.",
    photo: "photo-shibuya-group",
    alt: "Група PointCamp із прапором Японії на перехресті Сібуя",
    node: { x: 262, y: 70, labelDx: 0, labelDy: -12 },
  },
  {
    id: "fuji",
    name: "Фудзі",
    en: "Fuji",
    base: false,
    role: "На день · свій автобус",
    days: "5 квітня",
    text: "Джерела Осіно-Хаккай, озеро Кавагутіко й село Сайко. Канатна дорога і вид на Фудзі — якщо дозволить погода.",
    photo: "photo-fuji-window",
    alt: "Засніжена вершина Фудзі, фото з вікна",
    node: { x: 222, y: 80, labelDx: -8, labelDy: -12 },
  },
  {
    id: "osaka",
    name: "Осака",
    en: "Osaka",
    base: true,
    role: "База · 3 ночі",
    days: "6–9 квітня",
    text: "Живемо в районі Умеда. Нара й Кіото звідси зовсім близько, тож валізи більше не збираємо. Останній ранок в Осаці вільний.",
    photo: "photo-osaka-evening",
    alt: "Група PointCamp на вечірній набережній в Осаці",
    node: { x: 112, y: 122, labelDx: -26, labelDy: 4 },
  },
  {
    id: "nara",
    name: "Нара",
    en: "Nara",
    base: false,
    role: "На день · поїзд",
    days: "6 квітня",
    text: "Спільний обід, храм Тодай-дзі та олені, які вільно гуляють парком.",
    photo: "photo-nara-deer",
    alt: "Олень у парку Нари серед учасників поїздки",
    node: { x: 144, y: 130, labelDx: 18, labelDy: 14 },
  },
  {
    id: "kyoto",
    name: "Кіото",
    en: "Kyoto",
    base: false,
    role: "Два дні з Осаки",
    days: "7 і 8 квітня",
    text: "Перший день — храми зі своїм автобусом і гідом: Дайго-дзі, Стежка філософа, Срібний павільйон. Другий — тиха Оку-Сага й чайна церемонія.",
    photo: "photo-kyoto-pagoda",
    alt: "Пагода Ясака в Кіото ввечері",
    node: { x: 136, y: 100, labelDx: 0, labelDy: -12 },
  },
];

/** How we travel, shown under the route heading. */
export const ROUTE_LEGS: { route: string; how: string }[] = [
  { route: "Токіо → Осака → Токіо", how: "сінкансен" },
  { route: "Фудзі та храми Кіото", how: "свій автобус" },
  { route: "Нара й Оку-Сага", how: "поїзд" },
];

export type ProgramDay = {
  date: string;
  /** Filter pills: every place this day belongs to. */
  cities: CityId[];
  title: string;
  text: string;
  tags: string[];
  /** Our own photo, or a kanji plate where there is no photo of the place yet. */
  photo: string | null;
  kanji?: string;
  alt: string;
};

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    date: "1 квітня, чт",
    cities: ["tokyo"],
    title: "Приліт і Сінагава",
    text: "Поїздом з аеропорту їдемо до готелю в Сінагаві. Увечері — коротка прогулянка районом, щоб звикнути до міста.",
    tags: ["Поїзд", "Suica"],
    photo: "photo-arrival",
    alt: "Група PointCamp із валізами на вокзалі в Японії",
  },
  {
    date: "2 квітня, пт",
    cities: ["tokyo"],
    title: "teamLab, Харадзюку й Сібуя",
    text: "Зранку — цифрові інсталяції teamLab Planets. Далі святилище Мейдзі, Харадзюку, перехрестя Сібуя, оглядовий майданчик Shibuya Sky і спільні суші.",
    tags: ["Гід", "teamLab Planets", "Shibuya Sky"],
    photo: "photo-teamlab-lamps",
    alt: "Учасники PointCamp серед ламп в інсталяції teamLab",
  },
  {
    date: "3 квітня, сб",
    cities: ["tokyo"],
    title: "Асакуса, Уено й Акіхабара",
    text: "Старий Токіо в Асакусі, парк Уено, а після них — Акіхабара з поверхами аніме, манги та ігор.",
    tags: ["Гід", "Асакуса", "Акіхабара"],
    photo: "photo-akihabara-group",
    alt: "Група PointCamp біля станції Акіхабара",
  },
  {
    date: "4 квітня, нд",
    cities: ["tokyo"],
    title: "Tokyo Disneyland",
    text: "Цілий день у парку. Квитки входять у вартість, їдемо поїздом.",
    tags: ["Цілий день", "Квитки включено"],
    photo: null,
    kanji: "夢",
    alt: "Tokyo Disneyland",
  },
  {
    date: "5 квітня, пн",
    cities: ["fuji"],
    title: "День біля Фудзі",
    text: "Своїм автобусом: джерела Осіно-Хаккай, озеро Кавагутіко, село Сайко і спільний обід. Канатна дорога й вид на Фудзі — якщо дозволить погода.",
    tags: ["Свій автобус", "Спільний обід"],
    photo: "photo-fuji-window",
    alt: "Засніжена вершина Фудзі, фото з вікна",
  },
  {
    date: "6 квітня, вт",
    cities: ["osaka", "nara"],
    title: "Осака й Нара",
    text: "Зранку — сінкансен до Осаки, валізи їдуть окремо. Потім поїздом до Нари: спільний обід, храм Тодай-дзі й олені в парку.",
    tags: ["Сінкансен", "Спільний обід"],
    photo: "photo-nara-todaiji",
    alt: "Група PointCamp біля храму Тодай-дзі в Нарі",
  },
  {
    date: "7 квітня, ср",
    cities: ["kyoto"],
    title: "Храми Кіото",
    text: "Своїм автобусом і з гідом: храм Дайго-дзі, Стежка філософа, Срібний павільйон. Кійомідзу-дера і Гіон — якщо вистачить часу.",
    tags: ["Гід", "Свій автобус"],
    photo: "photo-kyoto-pagoda",
    alt: "Пагода Ясака в Кіото ввечері",
  },
  {
    date: "8 квітня, чт",
    cities: ["kyoto"],
    title: "Оку-Сага і чайна церемонія",
    text: "Поїздом до тихої околиці Кіото: храми Отагі й Адасіно. Після них — чайна церемонія.",
    tags: ["Поїзд", "Чайна церемонія"],
    photo: null,
    kanji: "茶",
    alt: "Чайна церемонія в Кіото",
  },
  {
    date: "9 квітня, пт",
    cities: ["osaka", "tokyo"],
    title: "Повернення до Токіо",
    text: "Вільний ранок в Осаці. Потім сінкансен до Токіо, час на покупки і прощальна вечеря.",
    tags: ["Сінкансен", "Прощальна вечеря"],
    photo: "photo-shinkansen",
    alt: "Сінкансен біля платформи",
  },
  {
    date: "10 квітня, сб",
    cities: ["tokyo"],
    title: "Виліт",
    text: "Виселяємося з готелю і їдемо поїздом до аеропорту.",
    tags: ["Поїзд", "Аеропорт"],
    photo: "photo-departure",
    alt: "Учасниці PointCamp в аеропорту перед вильотом",
  },
];
