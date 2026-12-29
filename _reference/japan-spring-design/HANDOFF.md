# PointCamp Japan Spring 2027 — design system «Neo-Tokyo Editorial»

Approved by Dima on 05.12.2026 from two drafts: `drafts/01-compact.html` (4 sections) and `drafts/02-full.html` (the whole page). Where they differ, **02 wins**. The drafts are the visual source of truth; their copy, photos, prices and route are **not** (they repeat the autumn 2026 page). This file records every UI decision; `tokens.json` holds the values; `src/styles.css` implements them (`ed-*` classes + Tailwind theme).

The idea in one line: a printed travel magazine about Tokyo. Warm paper, hairline ink frames with registration squares, one sakura highlighter, mono metadata, kanji in the margins.

## 1. Foundations

**Colour** (6 tokens, nothing else): `paper #F8F6F1` ground and cards · `ink #111111` text, 1 px frames, primary button, footer · `muted #555550` body copy · `gridline #D8D4CA` decorative hairlines · `sakura #F7C6D0` the one accent (always as a fill under ink text, never as text on paper) · `jpred #D91E2A` rare signal: status dot, stamp seal, form errors; at most one red element per screen.

**Type**: Kyiv Type Sans (PointCamp brand face) for headings and body; JetBrains Mono for metadata (eyebrows, labels, tags, dates, table amounts, dock; uppercase with tracking); Noto Sans JP for Japanese only. Draft 01's Unbounded + Inter are dropped; draft 02's Manrope was only a CDN stand-in for Kyiv Type Sans. All fonts are self-hosted subsets (`scripts/subset-font.py`), no Google Fonts request.

- Display h1: 800, uppercase, −0.025em, line-height 1.04 (the drafts' 0.95 makes Й and Ї touch the line above), clamp 36–48 px on phones, 60 px from sm, 72 px from xl. Three short lines, the last word under the highlighter.
- h2: 800, sentence case, 30 → 48 px, −0.02em. h3: 700, 20 → 24 px.
- Eyebrow: mono 12 px, 0.16em, uppercase, muted, always «漢字 · Назва».
- Body 14 → 16 px, lead 16 → 18 px, both `muted`, line-height 1.6.

**Shape**: cards and inputs are square (radius 0) with a 1 px ink border. Pills (9999 px) only for buttons, status pill, filter pills, the dock and round icon buttons. No shadows on cards; a soft shadow only on floating things (route preview, dock).

**Page**: content max 1280 px between two `gridline` side borders; sections are split by a 1 px ink rule; section padding 80 px (phones) / 112 px (lg). Body background: paper + dot grain on a 24 px grid + column hairlines every 120 px.

## 2. Signature details (the «UI дрібниці»)

1. **Registration squares**: 6 px paper squares with an ink border, centred on the four corners of every framed card (`ed-frame` + `<Reg />`). Framed: hero photo, About cards, the 7/10 card, omotenashi photo, programme day cards, the ticket, the form, 404.
2. **Sakura highlighter**: one word per heading sits on a sakura bar (42% of the letter height) that sweeps in from the left over 850 ms, once, when 35% in view (`<Mark>`). The hero mark sweeps on load with CSS only. At most one mark per section.
3. **Kanji marginalia**: a short vertical Japanese word at the right edge of each section from lg, ink at 28% (`<Marginalia>`). Current set: 春の日本, はじめに, 信頼, 声, 日本, おもてなし, 旅程, プログラム, 料金, 写真, 質問, 連絡.
4. **Kanji tiles**: 48–56 px square tiles with one bold kanji (About: 日 誰 旅 伴; Why Japan: 安 質 心). Fills step from sakura to paper, or ink / sakura / paper.
5. **Status pill** in the hero: red dot + mono caps. Text is neutral («Весна 2027 · набір триває»): no seat counters.
6. **Hero photo frame**: 4:5 photo in a registered frame, three scene buttons («01 TOKYO / 02 FUJI / 03 KYOTO», the active one on sakura) and a coordinate pill whose text scrambles into place on each switch.
7. **Reading progress**: a 2 px sakura line under the sticky header.
8. **Buttons**: primary = ink pill with paper text; secondary = paper pill with ink border (hover: sakura 50%). Primary CTAs are magnetic on fine pointers (follow the cursor by 20% / 26%, `data-magnetic`).
9. **Route rows**: number + huge uppercase city name + mono tags + round plus. On hover the city gets the highlighter and the other rows dim to 36%; a black «ДИВИТИСЬ» cursor pill follows the pointer with inertia and a tilted preview photo floats beside it (fine pointers only). A click opens an accordion (one at a time) with the day chip, a short text and a schematic mini map; the plus turns into a cross.
10. **Programme cards**: registered frame, 4:3 photo with a «ДЕНЬ 01» badge, title, text, mono sakura tags; city filter pills above (active = ink).
11. **Point Camp Pass**: the price as a ticket — sakura strip, price, dates, route, a perforated stub with a barcode. A click stamps a red round seal (bottom right, so it never covers the price). The stub stays still: the lift on hovering the CTA was removed (Dima, 27.12.2026).
12. **Checklist**: «У вартість входить» rows with small sakura squares on the left, as in the day cards. The ticked boxes that filled one by one were removed (Dima, 27.12.2026).
13. **Stat grid** 2×2 with shared ink borders, one cell tinted sakura; **rating bar** with cells split by ink hairlines; **review cards** in one bordered grid with numbered sakura chips.
14. **Filmstrip**: horizontal scroll-snap row of framed 4:5 photos with «FRAME 01» captions and two round arrow buttons.
15. **FAQ** (not in the drafts, derived): native `<details>` rows split by ink hairlines, mono number, bold question, the same round plus (sakura when open).
16. **Form**: square 44 px inputs with ink border on a 70% white field, mono caps labels, focus = sakura 20% fill, errors in red mono 11 px. Success: a «confirmation pass» card (sakura chip, dashed rule, route line) and 28 sakura petals falling for ~5 s.
17. **Floating dock**: a pill at the bottom that appears after the hero and leaves when the form is in view. Desktop: four numbered section links (current on sakura) + «Заявка». Phones: dates (+ price once approved) + «Заявка».
18. **Footer** on ink: sakura mono headings, socials as bordered mono chips, «Інші програми».
19. **Photo placeholder**: a paper → sakura gradient with «[ФОТО]» in mono; the same gradient shows while a photo loads.

**Motion**: one easing `cubic-bezier(0.22, 1, 0.36, 1)`. Under `prefers-reduced-motion` everything is static: highlights drawn, no scramble, no magnet, no cursor pill, no petals.

## 3. What was changed against the drafts, and why

| Draft | Build | Why |
|---|---|---|
| «Залишилось 4 місця», «Статус набору» button and modal | Removed; pill says «набір триває» | PointCamp voice: no urgency or seat counters |
| `★` glyphs (4,8 ★, 3–4★, ★ Філософія сервісу) | Words («оцінка з 5», «3–4 зірки») | No star glyphs: Apple draws U+2605 as a red emoji |
| Review with ❤️🙏 | Replaced by another real review | No emoji on landings; reviews are never edited |
| Unsplash photos | PointCamp's own photos from the `japan` repo; «[ФОТО]» where none | Photos must live in the repo with known credits |
| Google Fonts, Tailwind CDN | Self-hosted subsets, Tailwind v4 build | Standard S4/S5, speed |
| Croatia link in the header | Only in the footer «Інші програми» | Standard: other programmes only there |
| h1 «Подорож, що змінює світ», 3150 €, Kyoto–Nara–Osaka–USJ route | h1 «Сімейна подорож до Японії», `[ЦІНА]`, Tokyo → Kawaguchiko → Kyoto → Tokyo | Real trip: family group 1–10.04.2027; price not approved; no USJ |
| Checklist rows toggle on click | They only fill on scroll | Unticking «included» items reads as a bug |
| 3 About cards | 4 fact cards (dates, who, route, escort) | Landing standard, section 3 |
| No FAQ | FAQ section + FAQPage JSON-LD | Landing standard, section 11 |
| Line-height 0.95 on the h1 | 1.04 | Ukrainian diacritics collided |

## 4. Sections, in order

Header (sticky, mono nav from xl, CTA from md, burger below xl) · Hero `#top` · About `#about` · WhyUs `#why` · Reviews `#reviews` · WhyJapan `#why-japan` + Omotenashi `#omotenashi` · Route `#route` · Program `#program` · Price `#price` · Moments `#moments` · Faq `#faq` · FinalCTA `#contact` (form `#form`) · Footer · Dock.

**Teaser («coming soon») page**, 06.12.2026: the same system on one short page — sticky bar with the logo and a «Telegram-канал» pill, hero with the status pill «Скоро · нова програма», the display h1, a mono fact line, lead and two subscribe pills (Telegram ink, Instagram ghost), the framed Kyoto photo with the red round «СКОРО» seal (the only red element) and the coordinate pill, three kanji cards «Що вже відомо» (春 家 旅), a closing bordered band with the same two buttons and the phone, the ink footer. No pop-up.

## 5. Open design points

- Photos for Kawaguchiko / Fuji, the shinkansen day and Arashiyama (three «[ФОТО]» slots + hero scene 02).
- `og-image.jpg`: replaced on 29.12.2026 (banner «ЯПОНІЯ» behind Mount Fuji, logo, dates).

## 6. Review backlog (agreed with Dima 05.12.2026: go block by block and adjust)

The system stays. These are the review remarks to settle while walking the page one block at a time, in page order: Header → Hero → About → WhyUs → Reviews → WhyJapan → Omotenashi → Route → Program → Price → Moments → Faq → FinalCTA → Footer → Dock. Nothing here is decided yet; each item is a question for its block.

1. **Small mono text.** Labels at 10–11 px in caps with wide tracking are hard to read on a phone (tags, captions, dock, route legs, scene buttons, ticket lines). Proposal: 12 px minimum, mono only for short labels, longer strings in the main face.
2. **Page length on phones.** The mobile page is about 18 700 px; the ten programme cards in one column take roughly a quarter, so price and form are far down. Proposal for Program: a horizontal snap row or collapsible days below md.
3. **Cold tone.** Ink, paper, mono caps, coordinates and English micro-labels (ADMIT 1, FRAME 01, POINT CAMP PASS, JAPAN · SPRING 2027, TOKYO / FUJI / KYOTO) read as an architecture magazine rather than a family trip. Per block: decide which English labels stay as decoration and which become Ukrainian, and where photos of people should be larger.
4. **Desktop-only effects.** The «ДИВИТИСЬ» cursor pill, the floating preview photo, magnetic buttons and row dimming do not exist on touch, and ad traffic is mostly mobile. Per block: check that the phone version of Route, Price and Hero stands on its own, and whether any effect needs a touch equivalent or can simply be dropped.
5. **Sakura implication.** Petals and pink hint at blossom, while the Trips notes say Tokyo is likely past peak on 1–5 April and the copy promises no bloom. Rule to confirm: no blossom photo on the first screen; petals stay only as the form success moment.
6. **Family photos** (understood by Dima, handled through Content, board row of 05.12): the page shows only teen groups from 2026; the hero and WhyUs need a parent-with-child frame.
