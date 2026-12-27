/**
 * Japan spring 2027 (family trip): the one place for trip facts. The page, meta tags, FAQ
 * and JSON-LD read only from here; a number typed by hand in a component is a bug.
 * Bracketed placeholders stay visible on the page until Dima sends the real value.
 */

/**
 * What the site shows at «/»:
 * - "teaser": the short «coming soon» page (Teaser.tsx) — announcement of the new family
 *   programme with links to the Telegram channel and Instagram. No prices, no form.
 * - "full": the whole landing (FullPage.tsx).
 * Switch to "full" only when the facts below are real and Dima said «ок»; then rebuild.
 */
export const SITE_STAGE = "full" as "teaser" | "full";

/** Teaser copy reused by the page, meta tags and JSON-LD. */
export const TEASER_SEASON = "квітень 2027";
export const TEASER_PAGE_TITLE = "Сімейна подорож до Японії навесні 2027 — скоро | PointCamp";
export const TEASER_PAGE_DESCRIPTION =
  "Нова програма PointCamp: подорож до Японії для батьків із дітьми, квітень 2027. Програму й вартість опублікуємо на цій сторінці — анонс у Telegram та Instagram.";
/**
 * The teaser replaces a page that is already in search (the autumn 2026 landing on the
 * same address), so it stays indexable. Set to false to send «noindex, follow» instead.
 */
export const TEASER_INDEXABLE = true;

/**
 * Public address (Dima, 26.12.2026), used by canonical, OG, JSON-LD and the sitemap. The Sitemap
 * line of public/robots.txt repeats it. The subdomain is connected on launch day.
 */
export const SITE_URL = "https://sakura.pointcamp.com.ua/";

/*
 * Facts below: «Семейная Япония 1–10.04.2027: контекст для лендинга» (25.12.2026),
 * https://claude.ai/artifact/6n8MgKc23piQCwxsJxTwFw. Price and payment order approved by Dima
 * on 25.12.2026.
 */

/** Trip dates in Japan as shown on the page (Hero, About, Price, dock). */
export const TRIP_DATES = "1–10 квітня 2027";
/** Short form for tight places (mobile dock). */
export const TRIP_DATES_SHORT = "1–10 квітня";

/** The same dates, machine-readable (ISO YYYY-MM-DD), for the JSON-LD Event. */
export const START_ISO = "2027-04-01";
export const END_ISO = "2027-04-10";

/** Days and nights in Japan. */
export const TRIP_DAYS = 10;
export const TRIP_NIGHTS = 9;

/** One price for adults and children from this age; younger children are priced per family. */
export const PARTICIPANT_AGE = "від 6 років";

export const MAX_GROUP_SIZE = "16";

/** Price per person in a twin room, in euros. A number here also adds the JSON-LD Offer. */
export const PRICE_EUR: number | null = 3890;
export const PRICE_PLACEHOLDER = "[ЦІНА]";
/** «3890 €» or the placeholder. Rendered with `whitespace-nowrap`. */
export const PRICE_TEXT = PRICE_EUR === null ? PRICE_PLACEHOLDER : `${PRICE_EUR} €`;
/** Extra for a single room. */
export const SINGLE_ROOM_EUR = 1470;

/** Payment: the advance books the place, the rest is paid once the visa is issued. */
export const ADVANCE_EUR = 1500;
export const BALANCE_EUR = (PRICE_EUR ?? 0) - ADVANCE_EUR;
export const ADVANCE_TEXT = `${ADVANCE_EUR} €`;
export const BALANCE_TEXT = `${BALANCE_EUR} €`;

/**
 * Paid separately. Estimates of 25.12.2026 (flight: Google Flights from Warsaw; meals: the
 * Trips department's estimate; visa: as on the summer Japan landing). Dima confirms them
 * before launch.
 */
export const FLIGHT_FROM_EUR = 1200;
export const FLIGHT_TEXT = `${FLIGHT_FROM_EUR}–1500 €`;
export const VISA_EUR = 150;
/** PointCamp's partners issue the visa without the guest present; 150–250 € (Dima, 27.12.2026). */
export const VISA_TEXT = `${VISA_EUR}–250 €`;
export const MEALS_EUR = 250;

export const PRICE_EXTRAS: { text: string; note: string }[] = [
  { text: "Переліт з Європи до Токіо і назад", note: `≈ ${FLIGHT_TEXT}` },
  { text: "Віза через агентство", note: `≈ ${VISA_TEXT}` },
  { text: "Решта обідів і вечерь", note: `≈ ${MEALS_EUR} €` },
  { text: "Медична страховка", note: "оформлюєте самі" },
  {
    text: "Дорога з аеропорту до готелю в Токіо і назад",
    note: "≈ 5–40 €",
  },
  { text: "Інтернет, покупки, особисті витрати", note: "на ваш розсуд" },
];

/**
 * «Орієнтовно разом»: price + flight + visa + the other meals, per person. Without the
 * insurance, the road to the departure city and shopping (no figures for them).
 */
export const TRIP_BUDGET = `від ${(PRICE_EUR ?? 0) + FLIGHT_FROM_EUR + VISA_EUR + MEALS_EUR} €`;

/** Rating of both hotels, see the note at HOTELS. In words: no star glyphs on the page. */
export const HOTEL_STARS = "4 зірки";

/** Included in the price (Price checklist). */
export const PRICE_INCLUDED: string[] = [
  `${TRIP_NIGHTS} ночей у готелях ${HOTEL_STARS}: двомісні номери, сніданки`,
  "4 спільні обіди й вечері: суші на Сібуї, обід біля Фудзі, обід у Нарі, прощальна вечеря",
  "Сінкансен Токіо — Осака — Токіо",
  "Приватний трансфер до Фудзі, Кіото й Нари",
  "Метро й поїзди за програмою: видаємо поповнену картку Suica",
  "Квитки: Tokyo Disneyland, Shibuya Sky, канатна дорога біля Фудзі, храми",
  "Чайна церемонія в Кіото",
  "Супровід турлідера всю поїздку",
  "Оглядові екскурсії з місцевим гідом у Токіо й Кіото",
];

/**
 * Hotels, in order of the stay. Booked for all nine nights. Both are rated 4 stars on Expedia,
 * Hotels.com and Agoda / Booking.com (checked 27.12.2026; Japan has no official star system).
 * Another hotel means checking HOTEL_STARS again.
 */
export const HOTELS: { city: string; name: string; nights: string }[] = [
  {
    city: "Токіо, Сінагава",
    name: "Shinagawa Prince Hotel, Main Tower",
    nights: "1–6 і 9–10 квітня",
  },
  { city: "Осака, Умеда", name: "Villa Fontaine Grand Osaka Umeda", nights: "6–9 квітня" },
];

/**
 * Public contract of this trip (PDF on Dima's Google Drive, edition of 27.12.2026). A new price,
 * date or term needs a new PDF with a new edition date; the old file stays (clause 1.3).
 */
export const CONTRACT_URL =
  "https://drive.google.com/file/d/1IE3fxlEFiroP7MOrga035TdVVbSX1OHy/view";

/* ---------- Page copy reused by the page, meta tags and JSON-LD (one source each) */

/** Hero <h1> (three display lines, the last word carries the highlighter); also the Event name. */
export const TRIP_TITLE_LINES = ["Сімейна", "подорож", "до"] as const;
export const TRIP_TITLE_MARK = "Японії";
export const TRIP_TITLE = `${TRIP_TITLE_LINES.join(" ")} ${TRIP_TITLE_MARK}`;

/** Line under the hero <h1>: who the trip is for (Dima, 27.12.2026). */
export const TRIP_AUDIENCE = "Із дітьми, удвох або без компанії";

/** Route as shown on the page. */
export const TRIP_ROUTE = "Токіо — Осака — Токіо";

/** Hero lead under the h1; also the JSON-LD Event description. */
export const TRIP_SUMMARY = "Живемо в Токіо й Осаці, а на день їздимо до Фудзі, Кіото й Нари.";

/** <title>, og:title, twitter:title, WebPage name. */
export const PAGE_TITLE = "Сімейна подорож до Японії, 1–10 квітня 2027 | PointCamp";

/** Meta description (≤ 160 characters), og/twitter description, WebPage description. */
export const PAGE_DESCRIPTION = `Подорож до Японії для сімей, пар і тих, хто їде без компанії. ${TRIP_DATES}: Токіо, Фудзі, Осака, Кіото, Нара. До ${MAX_GROUP_SIZE} гостей, ${PRICE_TEXT} без перельоту й візи.`;

/** Cities of the route (JSON-LD Event locations), in order of the first visit. */
export const CITIES: { name: string; alternateName: string }[] = [
  { name: "Токіо", alternateName: "Tokyo" },
  { name: "Осака", alternateName: "Osaka" },
  { name: "Кіото", alternateName: "Kyoto" },
  { name: "Нара", alternateName: "Nara" },
];

/**
 * Manual launch switch. While false, the page is noindex and left out of sitemap.xml even
 * when every value above is real. Flip it to true only on launch day, then rebuild.
 */
export const LAUNCHED = true;

/* ---------- Derived (do not edit) */

/** True while a value still contains a «[…]» placeholder. */
export const isPlaceholder = (value: string): boolean => /\[[^\]]*\]/.test(value);

/** Placeholders that are still in the data (each one keeps the page out of search). */
export const PENDING_PLACEHOLDERS: string[] = Object.entries({
  TRIP_DATES,
  PARTICIPANT_AGE,
  MAX_GROUP_SIZE,
  PRICE_TEXT,
  ADVANCE_TEXT,
  PRICE_INCLUDED: PRICE_INCLUDED.join(" | "),
})
  .filter(([, value]) => isPlaceholder(value))
  .map(([name, value]) => `${name} = "${value}"`);

/**
 * Why the page is kept out of search right now (empty when it is indexable). While any
 * reason applies, the page renders <meta name="robots" content="noindex, follow"> and is
 * left out of sitemap.xml (scripts/write-seo.mjs prints the reasons on every build).
 */
export const NOINDEX_REASONS: string[] = [
  ...(LAUNCHED ? [] : ["LAUNCHED = false (flip it to true only on launch day)"]),
  ...PENDING_PLACEHOLDERS.map((p) => `placeholder left: ${p}`),
];

export const SEARCH_INDEXABLE = NOINDEX_REASONS.length === 0;

/** What the built page actually sends to search engines, for the current SITE_STAGE. */
export const PAGE_INDEXABLE = SITE_STAGE === "teaser" ? TEASER_INDEXABLE : SEARCH_INDEXABLE;

/* ---------- Telegram confirmation (success screen of the lead form) */

/**
 * «Підтвердити в Telegram» after a successful lead: a static link to the PointCamp
 * SendPulse bot that starts this landing's own flow (`?start=<flow id>`; no lead data in
 * the URL). While it is a «[…]» placeholder the button is not rendered and every build
 * prints a warning (scripts/write-seo.mjs).
 */
export const TG_CONFIRM_URL = "https://t.me/PointCampAdmin_Bot?start=6b3149ba42e02f5d2501fd3e";

/** False while TG_CONFIRM_URL is still the placeholder. */
export const TG_CONFIRM_READY = !isPlaceholder(TG_CONFIRM_URL);

/** «6–16 років» → { min: 6, max: 16 }; null while it is a placeholder or has no range. */
export function ageRange(value: string): { min: number; max: number } | null {
  if (isPlaceholder(value)) return null;
  const match = value.match(/(\d{1,2})\D+(\d{1,2})/);
  return match ? { min: Number(match[1]), max: Number(match[2]) } : null;
}

/** «16» → 16; null while it is a placeholder or not a whole number. */
export function groupSize(value: string): number | null {
  return /^\s*\d+\s*$/.test(value) ? Number(value) : null;
}
