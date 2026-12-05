/**
 * Route and day-by-day programme. PROVISIONAL: this follows the Trips department's draft
 * (sheet «Маршрут» of the costing, 03.12.2026), which Dima has not approved yet; the bus
 * legs and the final order of days may change. Edit only here: Route.tsx and Program.tsx
 * render it. Place names in Cyrillic, Latin only for brands (teamLab Planets, Shibuya Sky).
 */

export type CityId = "tokyo" | "kawaguchiko" | "kyoto";

export type RouteStop = {
  id: CityId;
  name: string;
  /** Latin label for the mini map and the preview caption. */
  en: string;
  days: string;
  tags: string;
  text: string;
  /** Preview photo (src/assets/japan), or null for «[ФОТО]». */
  photo: string | null;
  /** Position on the 320×180 mini map. */
  node: { x: number; y: number; labelDy: number };
};

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: "tokyo",
    name: "Токіо",
    en: "Tokyo",
    days: "Дні 1–4, 9–10",
    tags: "Асакуса · Сібуя · Акіхабара",
    text: "Початок і фінал маршруту. Старі квартали Асакуси, перехрестя Сібуя, Акіхабара, цифрові інсталяції teamLab Planets і час на покупки. Живемо в районі Сіндзюку.",
    photo: "photo-tokyo-neon",
    node: { x: 262, y: 70, labelDy: -12 },
  },
  {
    id: "kawaguchiko",
    name: "Кавагутіко",
    en: "Kawaguchiko",
    days: "День 5",
    tags: "Озеро · Фудзі · Пагода Чурейто",
    text: "Ніч біля озера Кавагутіко: пагода Чурейто, прогулянка берегом і вид на Фудзі, якщо дозволить погода.",
    photo: null,
    node: { x: 226, y: 84, labelDy: 20 },
  },
  {
    id: "kyoto",
    name: "Кіото",
    en: "Kyoto",
    days: "Дні 6–8",
    tags: "Гіон · Фусімі Інарі · Арасіяма",
    text: "Колишня столиця Японії: червоні ворота Фусімі Інарі, храм Кійомідзу-дера, вулички Гіону, бамбуковий гай Арасіями і чайна церемонія.",
    photo: "photo-kyoto-yasaka",
    node: { x: 146, y: 110, labelDy: -12 },
  },
];

/** Transfers between the stops, shown under the route heading. */
export const ROUTE_LEGS: { from: string; to: string; how: string }[] = [
  { from: "Токіо", to: "Кавагутіко", how: "автобус" },
  { from: "Кавагутіко", to: "Кіото", how: "автобус і сінкансен" },
  { from: "Кіото", to: "Токіо", how: "сінкансен" },
];

export type ProgramDay = {
  city: CityId;
  title: string;
  text: string;
  tags: string[];
  photo: string | null;
  alt: string;
};

export const PROGRAM_DAYS: ProgramDay[] = [
  {
    city: "tokyo",
    title: "Приліт і Токіо",
    text: "Зустрічаємося в аеропорту, їдемо до готелю в Сіндзюку й заселяємося. Увечері — коротка прогулянка районом, якщо дозволить час прильоту.",
    tags: ["Трансфер", "Сіндзюку"],
    photo: "photo-tokyo-neon",
    alt: "Вечірня вулиця Токіо з неоновими вивісками",
  },
  {
    city: "tokyo",
    title: "Асакуса й Акіхабара",
    text: "Старий Токіо: Асакуса і храм Сенсо-дзі, набережна Суміди, парк Уено. Після обіду — Акіхабара з поверхами аніме, манги та ігор.",
    tags: ["Сенсо-дзі", "Уено", "Акіхабара"],
    photo: "photo-tokyo-akihabara",
    alt: "Яскраві вивіски магазинів в Акіхабарі",
  },
  {
    city: "tokyo",
    title: "Харадзюку і Сібуя",
    text: "Святилище Мейдзі, вулиці Харадзюку, перехрестя Сібуя та оглядовий майданчик Shibuya Sky.",
    tags: ["Мейдзі", "Харадзюку", "Shibuya Sky"],
    photo: "photo-tokyo-shibuya",
    alt: "Перехрестя Сібуя ввечері, вид згори",
  },
  {
    city: "tokyo",
    title: "teamLab Planets і Тойосу",
    text: "Цифрові інсталяції teamLab Planets: закладаємо на них 3–4 години. Далі — район Тойосу і час на покупки.",
    tags: ["teamLab Planets", "Тойосу", "Покупки"],
    photo: "photo-tokyo-teamlab",
    alt: "Зал із цифровими квітами в teamLab",
  },
  {
    city: "kawaguchiko",
    title: "Озеро біля Фудзі",
    text: "Автобусом їдемо до озера Кавагутіко. Пагода Чурейто, прогулянка берегом, а якщо дозволить погода — канатна дорога і вид на Фудзі.",
    tags: ["Автобус", "Чурейто", "Фудзі"],
    photo: null,
    alt: "Озеро Кавагутіко з видом на Фудзі",
  },
  {
    city: "kyoto",
    title: "Дорога до Кіото",
    text: "Ранок біля озера. Потім автобус і сінкансен до Кіото, а ввечері — перша прогулянка районом Гіон.",
    tags: ["Сінкансен", "Гіон"],
    photo: null,
    alt: "Сінкансен на шляху до Кіото",
  },
  {
    city: "kyoto",
    title: "Фусімі Інарі та Кійомідзу-дера",
    text: "Зранку — тисячі червоних воріт Фусімі Інарі. Потім храм Кійомідзу-дера, вулички Саннендзака і Гіон.",
    tags: ["Фусімі Інарі", "Кійомідзу-дера", "Гіон"],
    photo: "photo-kyoto-yasaka",
    alt: "Вулиця старого Кіото з пагодою Ясака",
  },
  {
    city: "kyoto",
    title: "Арасіяма і чайна церемонія",
    text: "Бамбуковий гай і річка в Арасіямі, Золотий павільйон Кінкаку-дзі та чайна церемонія.",
    tags: ["Арасіяма", "Кінкаку-дзі", "Чайна церемонія"],
    photo: null,
    alt: "Бамбуковий гай в Арасіямі",
  },
  {
    city: "tokyo",
    title: "Повернення до Токіо",
    text: "Вільний ранок у Кіото. Після обіду — сінкансен до Токіо і спільна вечеря.",
    tags: ["Сінкансен", "Вечеря"],
    photo: "photo-tokyo-skyline",
    alt: "Панорама Токіо з висоти",
  },
  {
    city: "tokyo",
    title: "Виліт",
    text: "Виселяємося з готелю і їдемо до аеропорту.",
    tags: ["Трансфер", "Аеропорт"],
    photo: "photo-group-jump",
    alt: "Група PointCamp стрибає на площі в Токіо",
  },
];
