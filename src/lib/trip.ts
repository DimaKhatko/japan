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
export const SITE_STAGE: "teaser" | "full" = "teaser";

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

/** Children's age for the family group: pending. */
export const PARTICIPANT_AGE = "[ВІК]";

/** Maximum group size, the number only: pending. */
export const MAX_GROUP_SIZE = "[N]";

/**
 * Trip price in euros: not approved yet (the costing is with the Trips department).
 * A number here switches the page from «[ЦІНА]» to «3150 €» style and adds the JSON-LD Offer.
 */
export const PRICE_EUR: number | null = null;
export const PRICE_PLACEHOLDER = "[ЦІНА]";
/** «3150 €» or the placeholder. Rendered with `whitespace-nowrap`. */
export const PRICE_TEXT = PRICE_EUR === null ? PRICE_PLACEHOLDER : `${PRICE_EUR} €`;

/**
 * Paid separately. Amounts come from the approved drafts (they repeat the autumn 2026
 * page): confirm them for April 2027 together with the price.
 */
export const FLIGHT_FROM_EUR = 2000;
export const VISA_EUR = 120;
export const POCKET_MONEY_EUR = 300;
export const DEPARTURE_TRANSFER_EUR = 310;
/** Advance payment: pending. */
export const ADVANCE_TEXT = "[АВАНС]";

export const PRICE_EXTRAS: { text: string; note: string }[] = [
  { text: "Переліт", note: `від ${FLIGHT_FROM_EUR} €` },
  {
    text: "Дорога до міста вильоту і назад",
    note: `близько ${DEPARTURE_TRANSFER_EUR} € — Київ ↔ Будапешт / Варшава`,
  },
  { text: "Оформлення візи", note: `${VISA_EUR} €` },
  { text: "Кишенькові витрати", note: `близько ${POCKET_MONEY_EUR} €` },
];

/** Included in the price (Price checklist; FAQ reads the first items). Provisional copy. */
export const PRICE_INCLUDED: string[] = [
  "Проживання у двомісних номерах, готелі 3–4 зірки",
  "Харчування: [ХАРЧУВАННЯ]",
  "Увесь транспорт у Японії: сінкансен, автобуси, метро",
  "Вхідні квитки за програмою",
  "Команда PointCamp з групою на всьому маршруті",
  "Страхування на час поїздки",
  "Організація та координація поїздки",
  "Мерч PointCamp",
];

/* ---------- Page copy reused by the page, meta tags and JSON-LD (one source each) */

/** Hero <h1> (three display lines, the last word carries the highlighter); also the Event name. */
export const TRIP_TITLE_LINES = ["Сімейна", "подорож", "до"] as const;
export const TRIP_TITLE_MARK = "Японії";
export const TRIP_TITLE = `${TRIP_TITLE_LINES.join(" ")} ${TRIP_TITLE_MARK}`;

/** Route as shown on the page. */
export const TRIP_ROUTE = "Токіо — Кавагутіко — Кіото — Токіо";

/** Hero lead under the h1; also the JSON-LD Event description. */
export const TRIP_SUMMARY = `${TRIP_DAYS} днів у Японії для батьків із дітьми: Токіо, озеро Кавагутіко біля Фудзі та Кіото. Невелика група, з нею весь маршрут — команда PointCamp.`;

/** <title>, og:title, twitter:title, WebPage name. */
export const PAGE_TITLE = "Сімейна подорож до Японії, квітень 2027 | PointCamp";

/** Meta description (≤ 160 characters), og/twitter description, WebPage description. */
export const PAGE_DESCRIPTION = `Сімейна подорож до Японії ${TRIP_DATES}: Токіо, Кавагутіко біля Фудзі та Кіото. ${TRIP_DAYS} днів для батьків із дітьми, невелика група з командою PointCamp.`;

/** Cities of the route (JSON-LD Event locations), in order of the first visit. */
export const CITIES: { name: string; alternateName: string }[] = [
  { name: "Токіо", alternateName: "Tokyo" },
  { name: "Кавагутіко", alternateName: "Fujikawaguchiko" },
  { name: "Кіото", alternateName: "Kyoto" },
];

/**
 * Manual launch switch. While false, the page is noindex and left out of sitemap.xml even
 * when every value above is real. Flip it to true only on launch day, then rebuild.
 */
export const LAUNCHED = false;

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
export const TG_CONFIRM_URL = "[TG]";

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
