import type { ReactNode } from "react";
import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import kyivTypeSansUrl from "../assets/fonts/KyivTypeSans-Sub.woff2?url";
import { GTM_ID } from "@/lib/analytics";
import { PAGE_TITLE } from "@/lib/trip";
import { PREHYDRATION_GUARD } from "@/lib/prehydration";
import { SMOOTH_ANCHORS } from "@/lib/smooth-anchors";
import { SUBSCRIBE_GUARD } from "@/lib/subscribe-guard";

/**
 * Deferred Google Tag Manager (same loader as pointcamp-winter). `window.dataLayer` is
 * declared in <head> right away (so `lead_submit` pushes are never lost); gtm.js itself
 * is injected 3 s after `load` or on the first pointerdown / scroll / keydown /
 * touchstart, whichever comes first. GTM then processes everything already queued in
 * dataLayer, including the `gtm.js` event pushed here (the same event the standard
 * snippet pushes), so Page View / GA4 / Meta Pixel tags fire as before.
 */
const GTM_LOADER = `(function(w,d){var done=0,ev=['pointerdown','scroll','keydown','touchstart'];function load(){if(done)return;done=1;ev.forEach(function(e){w.removeEventListener(e,load)});w.dataLayer=w.dataLayer||[];w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';d.head.appendChild(j)}ev.forEach(function(e){w.addEventListener(e,load,{passive:true})});function later(){setTimeout(load,3000)}if(d.readyState==='complete')later();else w.addEventListener('load',later)})(window,document);`;

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="ed-frame max-w-md p-8 text-center">
        <p className="ed-eyebrow">404</p>
        <h1 className="mt-3 mb-0 text-3xl font-extrabold">Сторінку не знайдено</h1>
        <p className="mt-3 mb-0 text-sm text-muted">
          Можливо, посилання застаріло. Усе про подорож до Японії — на головній.
        </p>
        <Link to="/" className="ed-btn mt-6">
          На головну
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="ed-frame max-w-md p-8 text-center">
        <h1 className="m-0 text-2xl font-extrabold">Сторінка не завантажилася</h1>
        <p className="mt-3 mb-0 text-sm text-muted">
          Щось пішло не так. Спробуйте оновити сторінку або поверніться на головну.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="ed-btn"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Спробувати ще раз
          </button>
          <Link to="/" className="ed-btn ed-btn--ghost">
            На головну
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: PAGE_TITLE },
      { name: "author", content: "PointCamp" },
      { name: "theme-color", content: "#F8F6F1" },
    ],
    links: [
      // Only the main face is preloaded (subset, see scripts/subset-font.py); the same hashed
      // file is referenced by @font-face in styles.css, so it is fetched once.
      {
        rel: "preload",
        href: kyivTypeSansUrl,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: `${import.meta.env.BASE_URL}favicon.ico`, sizes: "any" },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: `${import.meta.env.BASE_URL}favicon-32x32.png`,
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: `${import.meta.env.BASE_URL}favicon-16x16.png`,
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "48x48",
        href: `${import.meta.env.BASE_URL}favicon-48x48.png`,
      },
      { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}apple-touch-icon.png` },
      { rel: "manifest", href: `${import.meta.env.BASE_URL}site.webmanifest` },
    ],
    scripts: [
      // Newsletter fields stay out of the lead form autofill (src/lib/subscribe-guard.ts).
      { children: SUBSCRIBE_GUARD },
      // Holds submits and taps on JS-only buttons until hydration (src/lib/prehydration.ts).
      { children: PREHYDRATION_GUARD },
      // Smooth anchor scrolling for every in-page link, from the first paint (src/lib/smooth-anchors.ts).
      { children: SMOOTH_ANCHORS },
      // Declared before anything else runs; gtm.js itself is deferred (GTM_LOADER).
      { children: "window.dataLayer=window.dataLayer||[];" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <head>
        <HeadContent />
      </head>
      <body>
        {/* Google Tag Manager (noscript): must be in body, never head */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: GTM_LOADER }} />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
