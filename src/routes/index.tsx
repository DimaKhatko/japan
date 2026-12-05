import { lazy, Suspense, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Dock } from "@/components/japan/Dock";
import { Header } from "@/components/japan/Header";
import { Hero } from "@/components/japan/Hero";
import { FAQ } from "@/lib/faq";

/*
 * Code splitting (as in pointcamp-winter): every section after the Hero is a lazy chunk.
 * They are still prerendered into the HTML (text for crawlers and AI search) and hydrate
 * when their chunk arrives.
 */
const lazySection = <K extends string>(load: () => Promise<Record<K, () => ReactNode>>, name: K) =>
  lazy(() => load().then((m) => ({ default: m[name] })));

const About = lazySection(() => import("@/components/japan/About"), "About");
const WhyUs = lazySection(() => import("@/components/japan/WhyUs"), "WhyUs");
const Reviews = lazySection(() => import("@/components/japan/Reviews"), "Reviews");
const WhyJapan = lazySection(() => import("@/components/japan/WhyJapan"), "WhyJapan");
const RouteSection = lazySection(() => import("@/components/japan/Route"), "Route");
const Program = lazySection(() => import("@/components/japan/Program"), "Program");
const Price = lazySection(() => import("@/components/japan/Price"), "Price");
const Moments = lazySection(() => import("@/components/japan/Moments"), "Moments");
const Faq = lazySection(() => import("@/components/japan/Faq"), "Faq");
const FinalCTA = lazySection(() => import("@/components/japan/FinalCTA"), "FinalCTA");
const Footer = lazySection(() => import("@/components/japan/Footer"), "Footer");

/** One Suspense boundary per lazy section, so each hydrates independently. */
function Deferred({ children }: { children: ReactNode }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}

import ogImagePath from "@/assets/japan/og-image.jpg";
import { BUILD_DATE } from "@/lib/buildDate.generated";
import {
  CITIES,
  END_ISO,
  MAX_GROUP_SIZE,
  PAGE_DESCRIPTION,
  PAGE_TITLE,
  PARTICIPANT_AGE,
  PRICE_EUR,
  PRICE_EXTRAS,
  TRIP_DAYS,
  SEARCH_INDEXABLE,
  START_ISO,
  TRIP_SUMMARY,
  TRIP_TITLE,
  ageRange,
  groupSize,
} from "@/lib/trip";

const SITE_URL = "https://japan.pointcamp.com.ua/";
const ORG_ID = "https://pointcamp.com.ua/#organization";
const PAGE_ID = `${SITE_URL}#webpage`;
const EVENT_ID = `${SITE_URL}#event`;
const FAQ_ID = `${SITE_URL}#faq`;

/**
 * OG image: 1200×630 screenshot of the desktop hero (see CLAUDE.md, «Re-shoot»). Imported
 * so Vite puts a content hash in the file name: a changed image gets a new URL, and
 * Facebook / Telegram fetch it again instead of showing their cached copy.
 */
const OG_IMAGE = {
  url: new URL(ogImagePath, SITE_URL).href,
  width: 1200,
  height: 630,
  alt: "PointCamp Japan 2027: сімейна подорож до Японії навесні. Вулиця старого Кіото з пагодою Ясака",
};

/** «Переліт (від 1200 €); оформлення візи — 100 €; …» from the Price list. */
const extrasText = PRICE_EXTRAS.map(
  (item) => `${item.text.charAt(0).toLowerCase()}${item.text.slice(1)} (${item.note})`,
).join("; ");

/**
 * JSON-LD @graph: the brand (same node and @id as on every PointCamp landing, so crawlers
 * and AI search merge them into one entity), this page, the trip as an Event with its
 * public Offer, and the FAQ (built from the same FAQ array as the visible section). All
 * trip values come from src/lib/trip.ts; age and group size only when they are real
 * values. Everything here must match the visible page.
 */
function structuredData() {
  const age = ageRange(PARTICIPANT_AGE);
  const capacity = groupSize(MAX_GROUP_SIZE);

  return {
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
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: "uk",
        dateModified: BUILD_DATE,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
        },
        about: { "@id": EVENT_ID },
        hasPart: { "@id": FAQ_ID },
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "Event",
        "@id": EVENT_ID,
        name: TRIP_TITLE,
        description: TRIP_SUMMARY,
        image: OG_IMAGE.url,
        url: SITE_URL,
        inLanguage: "uk",
        startDate: START_ISO,
        endDate: END_ISO,
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        ...(age
          ? {
              typicalAgeRange: `${age.min}-${age.max}`,
              audience: {
                "@type": "PeopleAudience",
                suggestedMinAge: age.min,
                suggestedMaxAge: age.max,
              },
            }
          : {}),
        ...(capacity ? { maximumAttendeeCapacity: capacity } : {}),
        location: CITIES.map((city) => ({
          "@type": "Place",
          name: city.name,
          alternateName: city.alternateName,
          address: {
            "@type": "PostalAddress",
            addressLocality: city.name,
            addressCountry: "JP",
          },
        })),
        organizer: { "@id": ORG_ID },
        performer: { "@id": ORG_ID },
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
                description: `${PRICE_EUR} € за ${TRIP_DAYS} днів у Японії. Окремо оплачуються: ${extrasText}.`,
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
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      // Bing Webmaster Tools site verification: keep permanently (removing it unverifies the site).
      { name: "msvalidate.01", content: "BF4250F50D78E77F8D1A4C8F71BA2B54" },
      // Until launch: LAUNCHED = false or placeholders left (NOINDEX_REASONS in trip.ts).
      ...(SEARCH_INDEXABLE ? [] : [{ name: "robots", content: "noindex, follow" }]),
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Point Camp" },
      { property: "og:locale", content: "uk_UA" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE.url },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: String(OG_IMAGE.width) },
      { property: "og:image:height", content: String(OG_IMAGE.height) },
      { property: "og:image:alt", content: OG_IMAGE.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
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
  return (
    <div className="relative min-h-screen overflow-x-clip text-ink">
      <Header />
      <main className="mx-auto max-w-7xl border-x border-gridline bg-paper/60">
        <Hero />
        <Deferred>
          <About />
        </Deferred>
        <Deferred>
          <WhyUs />
        </Deferred>
        <Deferred>
          <Reviews />
        </Deferred>
        <Deferred>
          <WhyJapan />
        </Deferred>
        <Deferred>
          <RouteSection />
        </Deferred>
        <Deferred>
          <Program />
        </Deferred>
        <Deferred>
          <Price />
        </Deferred>
        <Deferred>
          <Moments />
        </Deferred>
        <Deferred>
          <Faq />
        </Deferred>
        <Deferred>
          <FinalCTA />
        </Deferred>
      </main>
      <Deferred>
        <Footer />
      </Deferred>
      <Dock />
    </div>
  );
}
