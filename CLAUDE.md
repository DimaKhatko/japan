# CLAUDE.md — PointCamp Japan spring 2027 landing

## No address since 21.12.2026 — read first
- Dima gave `japan.pointcamp.com.ua` (Firebase site `pointcamp-japan`) to the summer teen landing, repo `DimaKhatko/japan-summer`. This family trip has no public page for now: recruiting is undecided.
- The deploy target here is now `japan-family` → site `pointcamp-japan-family`, which does **not exist** on purpose: a deploy from this branch fails instead of overwriting the summer landing. Never point it back to `pointcamp-japan`, and never deploy the branches `autumn-2026` or `dev` (their config still says `pointcamp-japan`); the restore steps below are out of date for the same reason.
- To bring the family trip back: Dima picks an address → create the site, connect the domain, then change `SITE_URL` (`src/routes/index.tsx`, `scripts/write-seo.mjs`) and the Sitemap line in `public/robots.txt`, which still say `japan.pointcamp.com.ua`.

## Repo facts
- Landing: family trip to Japan (parents with children), one group, 1–10 April 2027, Tokyo → Kawaguchiko → Kyoto → Tokyo.
- Built 05.12.2026 from a copy of `DimaKhatko/korea` (commit b5c9b2d) without history · Stack: TanStack Start (Lovable config) + React 19 + Tailwind v4 + Bun.
- Repo: `DimaKhatko/japan`, branch **`main`** (new history, first pushed 06.12.2026) · domain `japan.pointcamp.com.ua` · `LANDING = "japan"` · Firebase target `japan` → site `pointcamp-japan`.
- **The autumn 2026 landing is kept** in the same repo: branch `autumn-2026` is the frozen copy of what was live on 06.12.2026 (commit `46f3f2e`; never commit to it, never delete it), and branch `dev` is the old working branch at the same commit. `main` shares no history with them: do not merge. To put the autumn site back: in Dima's local folder `git fetch origin`, `git checkout autumn-2026`, `bun install`, `rm -rf dist && bun run build`, `firebase deploy --only hosting:japan` (its form needs the local `.env` with the Telegram variables, which is not in git). To come back here: `git checkout main`, `bun install`, build, deploy.
- Build output: `dist/client`. Firebase project `pointcamp-a1a24`.
- Default branch: `main`. Lockfile: `bun.lock` only.
- Config wrapper `@lovable.dev/vite-tanstack-config` 2.x with `nitro: false`; `bun run build` prerenders `/` with its full content to `dist/client/index.html`.

## Site stage (what «/» shows)
- `SITE_STAGE` in `src/lib/trip.ts`: **`"teaser"` now** — the «coming soon» page `src/components/japan/Teaser.tsx` (06.12.2026, Dima's task): announces the new family spring programme (квітень 2027, сезон сакури, Токіо та Кіото), two subscribe buttons to the Telegram channel `t.me/pointcamp` and Instagram `instagram.com/point_camp` in the first screen and again at the end, three «Що вже відомо» cards, footer without «Розділи». No prices, no dates beyond the month, no lead form, no pop-up; since 15.12.2026 a newsletter e-mail box under the two channel buttons (`Subscribe placement="hero"`) and in the footer (decided: a pop-up would cover the announcement on phones and in the Instagram in-app browser). Meta: `TEASER_PAGE_TITLE` / `TEASER_PAGE_DESCRIPTION`; JSON-LD is Organization + WebPage only; indexable (`TEASER_INDEXABLE = true`, because it replaces a page that is already in search) and listed in `sitemap.xml`.
- `"full"` — the whole landing `src/components/japan/FullPage.tsx` (all sections below). Switch only when the trip facts are real and Dima said «ок», then rebuild; indexing then follows `LAUNCHED` and the placeholders (`SEARCH_INDEXABLE`).
- `src/routes/index.tsx` loads the page of the current stage as a lazy chunk, so the teaser build does not ship the full landing's JS. `PAGE_INDEXABLE` is what the built page sends to search engines.

## Design source
- `_reference/japan-spring-design/` is the approved design system «Neo-Tokyo Editorial» (05.12.2026). Read `HANDOFF.md` first: foundations, the 19 signature details, what was changed against the drafts and why. `tokens.json` has the values; `drafts/` holds Dima's two HTML drafts (visual source only: their copy, photos, prices and route are outdated).
- Implementation: tokens as CSS variables and Tailwind theme in `src/styles.css` (`bg-paper`, `text-muted`, `border-gridline`, `bg-sakura`, `text-jpred`, `font-mono`, `font-jp`, `shadow-float`), component classes `ed-*` in the same file (`ed-frame` + `ed-sq`, `ed-jp`, `ed-eyebrow`, `ed-mark`, `ed-btn`, `ed-round`, `ed-tag`, `ed-chip`, `ed-photo`, `ed-acc`, `ed-city` / `ed-route-row`, `ed-cursor`, `ed-preview`, `ed-ticket` / `ed-stub` / `ed-seal`, `ed-box`, `ed-field`, `ed-check`, `ed-faq`). Shared React pieces in `src/components/japan/ui.tsx`: `Reg`, `Eyebrow`, `Marginalia`, `Mark`, `Photo`, `Section`, `H2`, `LEAD`.
- Do not redesign. New sections reuse these pieces; at most one sakura highlight per section, at most one red element per screen, radius only on pills.
- Fonts: self-hosted subsets in `src/assets/fonts/*-Sub.woff2` built by `scripts/subset-font.py` (fonttools + brotli, dev-only) from the sources next to them: Kyiv Type Sans (main, the only preloaded font), JetBrains Mono (metadata; no code ligatures), Noto Sans JP 500/700 (only the kana and kanji found in `src/**/*.ts(x)`). **After adding or changing any Japanese text run `python3 scripts/subset-font.py`, then build.**
- Images: sources `src/assets/japan/photo-*.webp`; `node scripts/images.mjs` (sharp, dev-only) writes `responsive/<name>-<480|800|1200>w.webp` (≤ 150 KB each) and `responsive/dimensions.json`; commit the outputs. Components use `<Photo name="photo-…">` (`ui.tsx`), which reads src/srcSet/width/height from `responsive()`; `name={null}` renders the «[ФОТО]» placeholder. Only the first hero scene is `fetchPriority="high"`. Credits: `src/assets/japan/PHOTO-CREDITS.md`.
- Motion always respects `prefers-reduced-motion` (see the end of `HANDOFF.md` §2).

## Trip data
- `src/lib/trip.ts` is the only place for facts: `TRIP_DATES` «1–10 квітня 2027», `START_ISO` / `END_ISO`, `TRIP_DAYS` 10 / `TRIP_NIGHTS` 9, `PARTICIPANT_AGE` (**`[ВІК]`**), `MAX_GROUP_SIZE` (**`[N]`**), `PRICE_EUR` (**`null` → page shows `[ЦІНА]`**, no JSON-LD Offer), `ADVANCE_TEXT` (**`[АВАНС]`**), `PRICE_INCLUDED` (meals line is **`[ХАРЧУВАННЯ]`**), `PRICE_EXTRAS` (flight from 2000 €, transfer ≈310 €, visa 120 €, pocket money ≈300 €: taken from Dima's drafts, i.e. the autumn 2026 page; confirm for April 2027), `TRIP_TITLE_LINES` + `TRIP_TITLE_MARK` (h1 «Сімейна подорож до Японії» = Event name), `TRIP_ROUTE`, `TRIP_SUMMARY`, `PAGE_TITLE`, `PAGE_DESCRIPTION`, `CITIES`, `LAUNCHED = false`, `TG_CONFIRM_URL` (**`[TG]`**).
- `src/lib/program.ts`: route stops, transfer legs and the ten programme days. **Provisional**: it follows the Trips department's draft (sheet «Маршрут» of the costing, 03.12.2026), not approved by Dima; bus legs and day order may change.
- `src/lib/faq.ts`: 8 provisional questions; every amount is a `trip.ts` constant.
- The page is `noindex, follow` and absent from `sitemap.xml` while `LAUNCHED` is false or any `[…]` placeholder remains (`NOINDEX_REASONS`; printed on every build).

## Page structure of the full landing (`src/components/japan/FullPage.tsx`)
Header · Hero `#top` · About `#about` · WhyUs `#why` · Reviews `#reviews` · WhyJapan `#why-japan` + `#omotenashi` · Route `#route` · Program `#program` · Price `#price` · Moments `#moments` · Faq `#faq` · FinalCTA `#contact` (form `#form`) · Footer · Dock.
- Header is sticky at every width (64 px bar + 2 px sakura reading progress; `--header-h: 66px`, `scroll-padding-top` = header + 10 px). Mono nav from xl, CTA from md, burger + lazy `MobileMenu` (Radix Dialog) below xl. Below md the CTA lives in the hero and in the dock.
- Every section after the Hero is a `React.lazy` chunk in its own Suspense boundary, still prerendered into the HTML.
- `Dock.tsx` (main chunk): floating bottom pill (after the hero, hidden when `#contact` is in view, `inert` while hidden) and the delegated magnetic-button listener for `[data-magnetic]`.
- `Mark` and the Price checklist are prerendered in their final state; after hydration, items still below the fold are armed (`data-armed`) and animate in on intersection. Nothing visible depends on JS.
- Program filter hides days with `hidden` (they stay in the HTML). Route accordions keep their text in the HTML too.
- Reviews are real and verbatim (from the `japan` and `korea` sites): never edit them.
- Client JS after the first paint: `scripts/defer-client-js.mjs` (part of `bun run build`). Pre-hydration safety: `src/lib/prehydration.ts` (`PREHYDRATION_GUARD`, `useReplayWhenHydrated`) for the form and the burger.
- Family format: parents are participants («ви їдете разом із дитиною»). No «діти без батьків», no counsellor ratios. Escort wording for now: «Команда PointCamp з групою на всьому маршруті» (composition to be confirmed with Dima).

## Scrolling
- **Smooth anchors** (13.12.2026, ported from pointcamp-family; Dima: every button scrolls smoothly): `src/lib/smooth-anchors.ts`, inline `SMOOTH_ANCHORS` script in `__root.tsx` (works before hydration). It animates `window.scrollTo` for every `a[href^="#"]` (easeInOutCubic, 450–1100 ms by distance, destination re-measured every frame, honours `scroll-padding-top` and the target's `scroll-margin-top`, stopped by wheel/touch/key, instant under reduced motion), then sets the hash and focuses the section. `history.scrollRestoration = "manual"`; a fresh visit without a hash starts at the top (a reload in the same tab is restored by the TanStack router). Never a global CSS `scroll-behavior: smooth` and not native smooth `scrollIntoView` (Instagram in-app jump on winter). JS-driven scrolls call `scrollToHash()`. Check scroll changes in the real Instagram in-app browser before a deploy.

## Newsletter subscription (15.12.2026, as in korea)
- `Subscribe.tsx` (`placement`: `hero` = teaser box under the Telegram / Instagram buttons; `price` = full page, after «Оплачується окремо»; `footer` = on ink above the bottom line) + `src/lib/subscribe.ts` (`SUBSCRIBE_PROGRAM` «Японія»). Copy fixed by Dima: «Підпишіться на розсилку PointCamp» / «Першими дізнавайтеся, коли відкриваємо набір, і читайте корисне про дитячі поїздки. Відписатися можна будь-коли.» / «Підписатися» / «Дякуємо! Ви в розсилці PointCamp.»; never say how often letters come. No consent checkbox, no double opt-in; honeypot `website`; pre-hydration guard as the lead form.
- **Newsletter block has no field until it is tapped** (21.12.2026): the Instagram in-app browser autofills every field of the page, and while Dima filled a lead on his iPhone (japan-summer) it scrolled down to the footer newsletter field, even when that field was `readOnly` (first fix, `subscribe-guard.ts`, removed). `Subscribe.tsx` renders a look-alike button (`{open ? <input> : <button>}`); the first tap mounts the real field and focuses it in the same tap (`flushSync`, needed for the iOS keyboard); a tap or focus outside removes it and keeps the draft. Confirmed by Dima in Instagram on japan-summer, 21.12.2026. Never render an `<input>` there by default.
- POST to the leads webhook with `kind: "subscribe"` (+ `landing`, `program`, `placement`, `email`, `page_url`, `utm_*`, `submitted_at`, `test`); Make «Integration Webhooks» routes it to the SendPulse book 89689001 «PointCamp — розсилка» (one module, variables `program` and `source` = landing; works without a `japan` lead branch). dataLayer `{ event: "newsletter_subscribe", placement }` after a confirmed 2xx, never on `?test=1` / `?qa=1`. Footer `--cv-h` re-measured on the teaser: 1250 / 1000 / 680 px.

## Standard v1 rules (S1–S6, concise)
- **S1 Lead submission.** `src/lib/lead.ts` (unchanged from korea except `LANDING`): Make scenario `pointcamp-leads`, webhook `https://hook.eu1.make.com/29wyg57rzqxtajir3fw537ce1vrs2ev2`; payload `landing, name, phone, email, participant, page_url, utm_*, submitted_at, test` + `event_id, fbp, fbc, user_agent`; one retry after 1500 ms; `lead_submit` pushed to `dataLayer` only after 2xx and never on `?test=1` / `?qa=1`. Form fields: «Імʼя», «Телефон», «E-mail» (required), «Хто планує їхати» (textarea, `participant`), consent, honeypot `website`. States idle → submitting → success | error; the error block keeps the filled form mounted. Tested 05.12.2026 on the local static build with the webhook mocked: one POST, correct payload with `test: true`, no `lead_submit`. **Not tested live**: the Make router has no `japan` branch yet (board row of 03.12), and this sandbox cannot reach `hook.eu1.make.com`.
- **S2 Analytics.** GTM `GTM-PGJNFD95` only, deferred loader in `__root.tsx`, noscript iframe; IDs in `src/lib/analytics.ts`. No `gtag.js`, no `fbq`. Events: `lead_submit`, `video_play`, `newsletter_subscribe` (15.12.2026, GA4 only, never a Meta Lead).
- **S3 Meta & crawl.** All in `src/routes/index.tsx`, each key once; Bing `msvalidate.01` stays forever; JSON-LD `@graph`: Organization (shared `@id`), WebPage, Event (`addressCountry` JP; Offer only when `PRICE_EUR` is a number), FAQPage. `public/robots.txt` allows the search and AI bots; `sitemap.xml` and `buildDate.generated.ts` are generated by `scripts/write-seo.mjs`.
- **S4 Build & hosting.** `vite.config.ts` as in korea. `firebase.json`: `public = dist/client`, no catch-all rewrite, cache headers; one target only in `.firebaserc`.
- **S5 Subfolder readiness.** No root-absolute asset URLs in TS/TSX/CSS; no Vite `base`.
- **S6 Content.** Ukrainian; parents «ви» lowercase; no urgency, no seat counters; no emoji or star glyphs («3–4 зірки»); never вогнище / ватра / багаття; never «поруч» about the team; do not promise weather-dependent things (Fuji view, cable car: «якщо дозволить погода»; sakura bloom is not promised anywhere). Place names in Cyrillic (Токіо, Кіото, Кавагутіко, Сіндзюку, Сібуя, Харадзюку, Асакуса, Акіхабара, Гіон, Фусімі Інарі, Кійомідзу-дера, Арасіяма, Кінкаку-дзі, Чурейто — spelling to be confirmed by Content), Latin only for brands (teamLab Planets, Shibuya Sky) and for the decorative mono labels (TOKYO, KYOTO, POINT CAMP PASS). Ranges with an en dash (1–10), routes and breaks with « — ». Visa: service name and amount only.

## Commands
- Install: `bun install`
- Clean build: `rm -rf dist && bun run build`
- Serve the build locally: `bunx serve dist/client -p 5000`
- Deploy: `firebase deploy --only hosting:japan` — deploys are done by Dima only, after his «ок».

## Conventions
- Work on `main`. No feature branches, no Firebase preview channels.
- Mobile-first: check 390×844 and 1440×900 on the static build, not the dev server.
- Code, comments and this file in English. Never write shell commands with `#` comments.
- Assets must be committed; nothing is fetched at runtime from outside the repo.

## Pending
- **Design review, block by block** (agreed with Dima 05.12.2026): walk the page in order and settle the remarks in `_reference/japan-spring-design/HANDOFF.md` §6 (small mono text, page length on phones, cold tone and English labels, desktop-only effects, sakura implication, family photos). Change nothing from that list without going through the block with Dima.
- **Deploy the teaser** to `japan.pointcamp.com.ua` after Dima's «ок» (it replaces the sold-out autumn page). Not checked yet in the real Instagram in-app browser.
- GitHub default branch of the repo is still `dev`: Dima can switch it to `main` in the repository settings.
- **Content from Dima / Trips**: price and advance, age range, group size, meals, final route and day programme, escort composition, departure and return dates from Ukraine, confirmation of the «paid separately» amounts for April 2027.
- **Photos**: Kawaguchiko / Fuji, shinkansen day, Arashiyama or tea ceremony; licences of the stock-looking photos (`PHOTO-CREDITS.md`); final `og-image.jpg` from the finished hero.
- **Copy pass** with Content by `pointcamp-voice`; confirm Japanese place-name spelling; check the source of «7/10 мандрівників відвідують Японію вдруге».
- **Make**: `japan` branch in the router (board row of 03.12, only after Dima's «ок»); then the live `?test=1` test. **SendPulse**: flow link for `TG_CONFIRM_URL`.
- Not run yet: Lighthouse mobile, pre-hydration submit on Slow 3G, check in the Instagram in-app browser.
- `vite-tsconfig-paths` deprecation notice on every build comes from the Lovable wrapper.
