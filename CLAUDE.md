# CLAUDE.md — PointCamp Japan spring 2027 landing

## Address and deploys — read first
- Address: **`sakura.pointcamp.com.ua`** (Dima, 26.12.2026). **Not connected yet**: the Firebase sites do not exist and there is no key in GitHub. `SITE_URL` in `src/lib/trip.ts` (read by `src/routes/index.tsx` and `scripts/write-seo.mjs`) + the Sitemap line in `public/robots.txt`.
- Live: `firebase.json`, target `sakura` → site `pointcamp-sakura`. Test: `firebase.test.json` → site `pointcamp-sakura-test` (`pointcamp-sakura-test.web.app`, noindex).
- **GitHub Actions, same as `japan-summer`** (secret `FIREBASE_SERVICE_ACCOUNT_POINTCAMP_A1A24`; until Dima adds it, a push only builds the site and prints a warning). Every push to `main` goes to the test address; `[skip ci]` in the message skips it. The live domain **only after Dima's «ок» for this release**: add a line to `.github/live-releases.md` (created with the first release) and push it. `scripts/indexnow.mjs` runs after a live deploy.
- One-time setup by Dima: create both sites (`firebase hosting:sites:create pointcamp-sakura --project pointcamp-a1a24`, the same for `pointcamp-sakura-test`), `firebase init hosting:github` for the key, connect the domain and its DNS record.
- `japan.pointcamp.com.ua` (site `pointcamp-japan`) belongs to the summer teen landing, repo `DimaKhatko/japan-summer`. Never deploy this repo there, and never deploy the branches `autumn-2026` or `dev` (their config still says `pointcamp-japan`).

## Repo facts
- Landing: trip to Japan for families, couples and adults, one group of 12–16, 1–10 April 2027. Bases Tokyo (1–6 and 9–10 April) and Osaka (6–9 April); day trips to Fuji, Nara and Kyoto.
- Built 05.12.2026 from a copy of `DimaKhatko/korea` (commit b5c9b2d) without history · Stack: TanStack Start (Lovable config) + React 19 + Tailwind v4 + Bun.
- Repo: `DimaKhatko/japan`, branch **`main`** (new history, first pushed 06.12.2026) · `LANDING = "japan_spring"` (board №133; the SendPulse field has the same name).
- **The autumn 2026 landing is kept** in the same repo: branch `autumn-2026` is the frozen copy of what was live on 06.12.2026 (commit `46f3f2e`; never commit to it, never delete it), and branch `dev` is the old working branch at the same commit. `main` shares no history with them: do not merge. To put the autumn site back: in Dima's local folder `git fetch origin`, `git checkout autumn-2026`, `bun install`, `rm -rf dist && bun run build`, `firebase deploy --only hosting:japan` (its form needs the local `.env` with the Telegram variables, which is not in git). To come back here: `git checkout main`, `bun install`, build, deploy.
- Build output: `dist/client`. Firebase project `pointcamp-a1a24`.
- Default branch: `main`. Lockfile: `bun.lock` only.
- Config wrapper `@lovable.dev/vite-tanstack-config` 2.x with `nitro: false`; `bun run build` prerenders `/` with its full content to `dist/client/index.html`.

## Site stage (what «/» shows)
- `SITE_STAGE` in `src/lib/trip.ts`: **`"full"` since 26.12.2026**. `"teaser"` — the «coming soon» page `src/components/japan/Teaser.tsx` (06.12.2026, Dima's task): announces the new family spring programme (квітень 2027, сезон сакури, Токіо та Кіото), two subscribe buttons to the Telegram channel `t.me/pointcamp` and Instagram `instagram.com/point_camp` in the first screen and again at the end, three «Що вже відомо» cards, footer without «Розділи». No prices, no dates beyond the month, no lead form, no pop-up; since 15.12.2026 a newsletter e-mail box under the two channel buttons (`Subscribe placement="hero"`) and in the footer (decided: a pop-up would cover the announcement on phones and in the Instagram in-app browser). Meta: `TEASER_PAGE_TITLE` / `TEASER_PAGE_DESCRIPTION`; JSON-LD is Organization + WebPage only; indexable (`TEASER_INDEXABLE = true`, because it replaces a page that is already in search) and listed in `sitemap.xml`.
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
- Source of facts: «Семейная Япония 1–10.04.2027: контекст для лендинга» (https://claude.ai/artifact/6n8MgKc23piQCwxsJxTwFw, 25.12.2026). Its section «Чего не обещать» is binding: no promise of sakura, of the Fuji view or the ropeway, of a visa; Kiyomizu-dera and Gion only «якщо вистачить часу»; the guide is there 3 days, no name or language.
- `src/lib/trip.ts` is the only place for facts: price 3890 € per person in a twin (one price from 6 years), single room +1470 €, advance 1500 €, balance 2390 € after the visa, group 12–16, hotels, «Оплачується окремо» (estimates of December 2026: Dima confirms them before launch; visa ≈ 150 € as on the summer landing).
- `src/lib/program.ts`: five route stops (`base` = we sleep there) and ten days. Day 5 (Fuji) may change to Kamakura after the bus quote (board №220).
- `src/lib/faq.ts`: 15 questions in three tabs; every amount is a `trip.ts` constant.
- The page is `noindex, follow` while `LAUNCHED` is false or a `[…]` placeholder remains (`NOINDEX_REASONS`).

## Page structure of the full landing (`src/components/japan/FullPage.tsx`)
Header · Hero `#top` · Ticker · Highlights `#highlights` · About `#about` · WhyUs `#why` · Reviews `#reviews` · Route `#route` · Program `#program` · Price `#price` · Faq `#faq` · FinalCTA `#contact` (form `#form`) · Footer · Dock · Reveal.
- **Public contract** (27.12.2026): `CONTRACT_URL` in `src/lib/trip.ts`, footer link «Публічний договір» left of «Обробка персональних даних». A PDF on Dima's Google Drive, open by link; source: claude.ai Project «Лендинги», doc `claude/japan-spring-contract.html`. The contract, the FAQ and `trip.ts` must say the same: a new price, date or term means a new PDF with a new edition date, and the old file stays (clause 1.3).
- **Second pass through the summer Japan landing** (26.12.2026, Dima's task): its worked-out mechanics in this style. Rule from there: each fact once, each block one job (no fact cards that repeat the hero).
  - Hero: phones show h1, photo, dates, price and the request button in the first screen; `Ticker` below names only programme items that the lead does not.
  - Hero scenes (Dima, 26.12.2026: add Osaka, brighter photos): Токіо (Ginza), Осака (Umeda skyline), Нара (deer), Кіото (Daigo-ji), all stock photos. The former scenes (`photo-group-jump`, pagoda at night) are off the hero.
  - Dima, 26.12.2026: «we are an urban programme». The hero shows big-city Japan first: Tokyo = Ginza high-rises (`photo-loc-ginza` on phones, `photo-loc-ginza-tall` from md), Osaka = the Umeda skyline (approved). Ginza is not in the day-by-day programme: do not caption it as a visit until Dima adds it.
  - Highlights «Що чекає»: photo grid from md, a swipe strip of tall crops (`tall` prop of `Photo`) on phones. It took over the former «Моменти» filmstrip.
  - About = positioning + comfort facts (merged with the former WhyJapan). WhyUs = Dima and the guide.
  - Reviews: set, order and trip dates of the summer landing, rating chips open the source, video review «Ліза» (`VideoReview.tsx`, mp4 loads on the first tap, `video_play` / `review_liza`), the first request button after the hero.
  - Route: real coastline map (`RouteMap.tsx`, `src/lib/route-map.ts`); the active row is marked on it.
  - Program: day ribbon (`.ed-days`), the centre card is the active day; opens on 1 April with the departure card peeking on the left; place pills jump to the first day of a place.
  - Price: quiet last line `TRIP_BUDGET` (price + flight from 1200 + visa + meals).
  - FAQ: three topic tabs on radio inputs, no JS; JSON-LD reads the flat `FAQ`.
  - Form: three next steps, dates and price on top, all fields required, `showCard()` after sending.
  - Buttons: arrow, no hover on touch, a sakura ring twice when a request button appears on phones (`Reveal.tsx`, `.ed-pulse`). Only clickable things react to the pointer.
  - Not taken on purpose: 1 : 5 escort ratio, parents' channel, rituals, «що помітили батьки» (teen trip only), the hotel photo (another tower of Shinagawa Prince), insurance in the price (here guests buy it themselves).
- Header is sticky at every width (64 px bar + 2 px sakura reading progress; `--header-h: 66px`, `scroll-padding-top` = header + 10 px). Mono nav from xl, CTA from md, burger + lazy `MobileMenu` (Radix Dialog) below xl. Below md the CTA lives in the hero and in the dock.
- Every section after the Hero is a `React.lazy` chunk in its own Suspense boundary, still prerendered into the HTML.
- `Dock.tsx` (main chunk): floating bottom pill (after the hero, hidden when `#contact` is in view, `inert` while hidden).
- `Mark` and the Price checklist are prerendered in their final state; after hydration, items still below the fold are armed (`data-armed`) and animate in on intersection. Nothing visible depends on JS.
- **Tricks from Dima's prototype (drafts/01-compact.html) and their phone versions** (26.12.2026): a tap on the hero photo shows the next scene (tag «1/4 · Осака →» names the next city, because phones have no city buttons); route rows sit on a sakura thread that draws with the scroll, on touch the row in the middle of the screen is highlighted and the others dim (`data-live` / `data-focus`), an open row shows the photo; the ticket has notches, and on touch the seal lands by itself when the ticket is in view. The cursor pill and the floating photo hide over an open row.
- Stock photos of places (`photo-loc-*`, Unsplash, list and licence in `PHOTO-CREDITS.md`, download script `scripts/stock-photos.mjs`) are allowed since 26.12.2026 (Dima): in Highlights, in the photo strip of an open Route row (`gallery` in program.ts) and in Program. Not in paid ads for Disneyland. People and moments stay our own; a day without any photo shows a kanji plate (`kanji` in program.ts). The «7/10» figure of the drafts had no source and is gone.
- **Dock on phones** hides while a section's own «#form» button is on the screen (Dima's rule of 20.12.2026).
- **Lead form text fields use `TapField`** (`src/lib/tap-field.tsx`, from japan-summer): no text input is in the DOM before the first tap, otherwise the Instagram in-app browser autofills it and scrolls to the form. Never render a plain `<input>` there.
- Route accordions keep their text in the HTML too.
- Reviews are real and verbatim (from the `japan` and `korea` sites): never edit them.
- Client JS after the first paint: `scripts/defer-client-js.mjs` (part of `bun run build`). Pre-hydration safety: `src/lib/prehydration.ts` (`PREHYDRATION_GUARD`, `useReplayWhenHydrated`) for the form and the burger.
- Family format: parents are participants («ви їдете разом із дитиною»). No «діти без батьків», no counsellor ratios. Escort: Дима Хатько (he wants «Дима», not «Дмитро») the whole trip, a local guide on 2, 3 and 7 April. Main positioning (Dima): an adult trip you can bring children on, a first Japan without rush, sakura is a bonus.

## Scrolling
- **Smooth anchors** (13.12.2026, ported from pointcamp-family; Dima: every button scrolls smoothly): `src/lib/smooth-anchors.ts`, inline `SMOOTH_ANCHORS` script in `__root.tsx` (works before hydration). It animates `window.scrollTo` for every `a[href^="#"]` (easeInOutCubic, 450–1100 ms by distance, destination re-measured every frame, honours `scroll-padding-top` and the target's `scroll-margin-top`, stopped by wheel/touch/key, instant under reduced motion), then sets the hash and focuses the section. `history.scrollRestoration = "manual"`; a fresh visit without a hash starts at the top (a reload in the same tab is restored by the TanStack router). Never a global CSS `scroll-behavior: smooth` and not native smooth `scrollIntoView` (Instagram in-app jump on winter). JS-driven scrolls call `scrollToHash()`. Check scroll changes in the real Instagram in-app browser before a deploy.

## Newsletter subscription (15.12.2026, as in korea)
- On the full page **only in the footer since 27.12.2026** (Dima: no block after the price for now; `placement="price"` stays supported in the code but is not rendered). `Subscribe.tsx` (`placement`: `hero` = teaser box under the Telegram / Instagram buttons; `footer` = on ink above the bottom line) + `src/lib/subscribe.ts` (`SUBSCRIBE_PROGRAM` «Японія»). Copy fixed by Dima: «Підпишіться на розсилку PointCamp» / «Першими дізнавайтеся, коли відкриваємо набір, і читайте корисне про дитячі поїздки. Відписатися можна будь-коли.» / «Підписатися» / «Дякуємо! Ви в розсилці PointCamp.»; never say how often letters come. No consent checkbox, no double opt-in; honeypot `website`; pre-hydration guard as the lead form.
- **Newsletter block has no field until it is tapped** (21.12.2026): the Instagram in-app browser autofills every field of the page, and while Dima filled a lead on his iPhone (japan-summer) it scrolled down to the footer newsletter field, even when that field was `readOnly` (first fix, `subscribe-guard.ts`, removed). `Subscribe.tsx` renders a look-alike button (`{open ? <input> : <button>}`); the first tap mounts the real field and focuses it in the same tap (`flushSync`, needed for the iOS keyboard); a tap or focus outside removes it and keeps the draft. Confirmed by Dima in Instagram on japan-summer, 21.12.2026. Never render an `<input>` there by default.
- POST to the leads webhook with `kind: "subscribe"` (+ `landing`, `program`, `placement`, `email`, `page_url`, `utm_*`, `submitted_at`, `test`); Make «Integration Webhooks» routes it to the SendPulse book 89689001 «PointCamp — розсилка» (one module, variables `program` and `source` = landing; works without a `japan` lead branch). dataLayer `{ event: "newsletter_subscribe", placement }` after a confirmed 2xx, never on `?test=1` / `?qa=1`. Footer `--cv-h` re-measured on the teaser: 1250 / 1000 / 680 px.

## Standard v1 rules (S1–S6, concise)
- **S1 Lead submission.** `src/lib/lead.ts` (unchanged from korea except `LANDING`): Make scenario `pointcamp-leads`, webhook `https://hook.eu1.make.com/29wyg57rzqxtajir3fw537ce1vrs2ev2`; payload `landing, name, phone, email, participant, page_url, utm_*, submitted_at, test` + `event_id, fbp, fbc, user_agent`; one retry after 1500 ms; `lead_submit` pushed to `dataLayer` only after 2xx and never on `?test=1` / `?qa=1`. Form fields: «Імʼя», «Телефон», «E-mail» (required), «Хто планує їхати» (textarea, `participant`), consent, honeypot `website`. States idle → submitting → success | error; the error block keeps the filled form mounted. Tested 05.12.2026 on the local static build with the webhook mocked: one POST, correct payload with `test: true`, no `lead_submit`. Re-tested 26.12.2026 the same way (test visit, normal visit, failed webhook). **Not tested live**: the Make router has no `japan_spring` branch yet (board №16), and this sandbox cannot reach `hook.eu1.make.com`.
- **S2 Analytics.** GTM `GTM-PGJNFD95` only, deferred loader in `__root.tsx`, noscript iframe; IDs in `src/lib/analytics.ts`. No `gtag.js`, no `fbq`. Events: `lead_submit`, `video_play`, `newsletter_subscribe` (15.12.2026, GA4 only, never a Meta Lead).
- **S3 Meta & crawl.** All in `src/routes/index.tsx`, each key once; Bing `msvalidate.01` stays forever; JSON-LD `@graph`: Organization (shared `@id`), WebPage, Event (`addressCountry` JP; Offer only when `PRICE_EUR` is a number), FAQPage. `public/robots.txt` allows the search and AI bots; `sitemap.xml` and `buildDate.generated.ts` are generated by `scripts/write-seo.mjs`.
- **S4 Build & hosting.** `vite.config.ts` as in korea. `firebase.json`: `public = dist/client`, no catch-all rewrite, cache headers; one target only in `.firebaserc`.
- **S5 Subfolder readiness.** No root-absolute asset URLs in TS/TSX/CSS; no Vite `base`.
- **S6 Content.** Ukrainian; parents «ви» lowercase; no urgency, no seat counters; no emoji or star glyphs («3–4 зірки»); never вогнище / ватра / багаття; never «поруч» about the team; do not promise weather-dependent things (Fuji view, cable car: «якщо дозволить погода»; sakura bloom is not promised anywhere). Place names in Cyrillic (Токіо, Кіото, Кавагутіко, Сіндзюку, Сібуя, Харадзюку, Асакуса, Акіхабара, Гіон, Фусімі Інарі, Кійомідзу-дера, Арасіяма, Кінкаку-дзі, Чурейто — spelling to be confirmed by Content), Latin only for brands (teamLab Planets, Shibuya Sky) and for the decorative mono labels (TOKYO, KYOTO, POINT CAMP PASS). Ranges with an en dash (1–10), routes and breaks with « — ». Visa: service name and amount only.

## Commands
- Install: `bun install`
- Clean build: `rm -rf dist && bun run build`
- Serve the build locally: `bunx serve dist/client -p 5000`
- Deploy: see «Address and deploys» at the top.

## Conventions
- Work on `main`. No feature branches, no Firebase preview channels.
- Mobile-first: check 390×844 and 1440×900 on the static build, not the dev server.
- Code, comments and this file in English. Never write shell commands with `#` comments.
- Assets must be committed; nothing is fetched at runtime from outside the repo.

## Pending (26.12.2026)
- **Dima decides**: refund terms, also after a visa refusal (not on the page until then); last day to join (proposed 1 March 2027); flying together or meeting at the hotel; rooms for families of 3–4; confirmation of the «paid separately» estimates.
- **Launch day**: Firebase sites, key and domain (top of this file), Make branch `japan_spring` (board №16; the approved letter says «Токіо та Кіото» and links to japan.pointcamp.com.ua, both to update), SendPulse flow for `TG_CONFIRM_URL`, `LAUNCHED = true`, Meta conversion «Lead sakura», live `?test=1` and `?qa=1`, check in the real Instagram in-app browser.
- **Photos** (Content, board №54): a parent with a child (places are covered by 21 Unsplash photos since 26.12.2026). Stock-looking photos of the old site are no longer on the page.
- **Copy**: Dima has not proofread the new texts yet; Cyrillic spelling of place names to confirm.
- Not run: Lighthouse mobile, pre-hydration submit on Slow 3G.
