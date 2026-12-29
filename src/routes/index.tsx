import { lazy, Suspense, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { FAQ } from "@/lib/faq";
import { PROGRAM_DAYS } from "@/lib/program";

/*
 * «/» renders one of two pages, chosen by SITE_STAGE in src/lib/trip.ts: the «coming soon»
 * teaser or the whole landing. Both are lazy chunks, so the build ships only the JS of the
 * page it shows first; either way the page is prerendered into the HTML.
 */
const lazyPage = <K extends string>(load: () => Promise<Record<K, () => ReactNode>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })));

const Teaser = lazyPage(() => import("@/components/japan/Teaser"), "Teaser");
const FullPage = lazyPage(() => import("@/components/japan/FullPage"), "FullPage");

import ogImagePath from "@/assets/japan/og-image.jpg";
import { BUILD_DATE } from "@/lib/buildDate.generated";
import {
  MAX_GROUP_SIZE,
  PAGE_DESCRIPTION,
  PAGE_TITLE,
  PRICE_EUR,
  PRICE_EXTRAS,
  PRICE_TEXT,
  TRIP_AUDIENCE,
  TRIP_DATES,
  TRIP_DAYS,
  TRIP_NIGHTS,
  PAGE_INDEXABLE,
  SITE_STAGE,
  SITE_URL,
  TEASER_PAGE_DESCRIPTION,
  TEASER_PAGE_TITLE,
  TRIP_SUMMARY,
  TRIP_TITLE,
} from "@/lib/trip";

const IS_TEASER = SITE_STAGE === "teaser";
/** Title and description of the page that is actually shown. */
const META_TITLE = IS_TEASER ? TEASER_PAGE_TITLE : PAGE_TITLE;
const META_DESCRIPTION = IS_TEASER ? TEASER_PAGE_DESCRIPTION : PAGE_DESCRIPTION;
const ORG_ID = "https://pointcamp.com.ua/#organization";
const PAGE_ID = `${SITE_URL}#webpage`;
const TRIP_ID = `${SITE_URL}#trip`;
const FAQ_ID = `${SITE_URL}#faq`;

/**
 * OG image: 1200×630 banner «ЯПОНІЯ» behind Mount Fuji (see PHOTO-CREDITS.md). Imported
 * so Vite puts a content hash in the file name: a changed image gets a new URL, and
 * Facebook / Telegram fetch it again instead of showing their cached copy.
 */
const OG_IMAGE = {
  url: new URL(ogImagePath, SITE_URL).href,
  width: 1200,
  height: 630,
  alt: "PointCamp: сімейна подорож до Японії, 1–10 квітня 2027. Напис «Японія» за засніженою горою Фудзі",
};

/** «Переліт (від 1200 €); оформлення візи — 100 €; …» from the Price list. */
const extrasText = PRICE_EXTRAS.map(
  (item) => `${item.text.charAt(0).toLowerCase()}${item.text.slice(1)} (${item.note})`,
).join("; ");

/**
 * JSON-LD @graph: the brand (same node and @id as on every PointCamp landing, so crawlers
 * and AI search merge them into one entity), this page, the trip as a TouristTrip with its
 * day-by-day itinerary and public Offer, and the FAQ (built from the same FAQ array as the
 * visible section). Not an Event: Google's Event guidelines name trip packages as something
 * that must not be marked up as an event. Everything here must match the visible page.
 */
function structuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Point Camp",
        alternateName: "PointCamp",
        url: "https://pointcamp.com.ua/",
        logo: `${SITE_URL}favicon-512x512.png`,
        foundingDate: "2011",
        sameAs: [
          "https://www.facebook.com/pointcamp",
          "https://www.instagram.com/point_camp",
          "https://t.me/pointcamp",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+380992217373",
          contactType: "customer service",
          email: "contact@pointcamp.com.ua",
          availableLanguage: ["uk"],
        },
      },
      {
        "@type": "WebPage",
        "@id": PAGE_ID,
        url: SITE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: "uk",
        dateModified: BUILD_DATE,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
        },
        ...(IS_TEASER ? {} : { about: { "@id": TRIP_ID }, hasPart: { "@id": FAQ_ID } }),
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "TouristTrip",
        "@id": TRIP_ID,
        name: `${TRIP_TITLE}, ${TRIP_DATES}`,
        description: `${TRIP_SUMMARY} ${TRIP_AUDIENCE}. ${TRIP_DATES}, ${TRIP_DAYS} днів і ${TRIP_NIGHTS} ночей, до ${MAX_GROUP_SIZE} гостей. ${PRICE_TEXT} за людину без перельоту й візи.`,
        image: OG_IMAGE.url,
        url: SITE_URL,
        touristType: ["Сімʼї з дітьми", "Пари", "Ті, хто їде без компанії"],
        provider: { "@id": ORG_ID },
        itinerary: {
          "@type": "ItemList",
          numberOfItems: PROGRAM_DAYS.length,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: PROGRAM_DAYS.map((day, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${day.date}: ${day.title}`,
            description: `${day.points.join(". ")}.`,
          })),
        },
        // The Offer appears only once the price is approved (PRICE_EUR in trip.ts).
        ...(PRICE_EUR !== null
          ? {
              offers: {
                "@type": "Offer",
                price: String(PRICE_EUR),
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                url: `${SITE_URL}#form`,
                validFrom: BUILD_DATE,
                description: `${PRICE_EUR} € за людину у двомісному номері, ${TRIP_DAYS} днів у Японії. Окремо оплачуються: ${extrasText}.`,
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        "@id": FAQ_ID,
        url: `${SITE_URL}#faq`,
        inLanguage: "uk",
        isPartOf: { "@id": PAGE_ID },
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  // The teaser states no trip facts: only the brand and the page itself.
  return IS_TEASER ? { ...graph, "@graph": graph["@graph"].slice(0, 2) } : graph;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: META_TITLE },
      { name: "description", content: META_DESCRIPTION },
      // Bing Webmaster Tools site verification: keep permanently (removing it unverifies the site).
      { name: "msvalidate.01", content: "BF4250F50D78E77F8D1A4C8F71BA2B54" },
      // PAGE_INDEXABLE in trip.ts: teaser → TEASER_INDEXABLE; full → LAUNCHED and no placeholders.
      // max-image-preview:large lets Google show the big photo next to the result.
      {
        name: "robots",
        content: PAGE_INDEXABLE ? "index, follow, max-image-preview:large" : "noindex, follow",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Point Camp" },
      { property: "og:locale", content: "uk_UA" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: META_TITLE },
      { property: "og:description", content: META_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE.url },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: String(OG_IMAGE.width) },
      { property: "og:image:height", content: String(OG_IMAGE.height) },
      { property: "og:image:alt", content: OG_IMAGE.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: META_TITLE },
      { name: "twitter:description", content: META_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE.url },
      { name: "twitter:image:alt", content: OG_IMAGE.alt },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData()),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Suspense fallback={null}>{IS_TEASER ? <Teaser /> : <FullPage />}</Suspense>;
}
