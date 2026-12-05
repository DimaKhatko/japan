import { Eyebrow, H2, Section } from "./ui";

/* ---------- Copy and data (edit here) */

const RATINGS: { value: string; source: string; note: string; ariaLabel: string }[] = [
  {
    value: "4,8",
    source: "Google Maps · Point Camp",
    note: "оцінка з 5 · 17 відгуків",
    ariaLabel: "4,8 з 5 на Google Maps, 17 відгуків",
  },
  {
    value: "98%",
    source: "Рекомендують · Facebook",
    note: "Point Camp · 64 відгуки",
    ariaLabel: "98% рекомендують у Facebook, 64 відгуки",
  },
];

/** Real parent reviews, verbatim (including the «)» smileys). Never edit or correct them. */
const QUOTES: { text: string; author: string }[] = [
  {
    text: "Хлопці, від нашої родини вам велика подяка) Андрій у дикому захопленні від поїздки) я такого щасливого сина давно не бачила)",
    author: "Мама Андрія",
  },
  {
    text: "Добрий день, Дмитро. Дуже дякую за неймовірну подорож до далекої Японії, за новий безцінний досвід, що отримав мій син. Дитина приїхала не тільки з новими враженнями та почуттями, а й з новою мотивацією до життя.",
    author: "Мама учасника",
  },
  {
    text: "Хороша організація, класна команда. Вдячна за підхід і турботу про сина",
    author: "Уляна, мама Матвія",
  },
];

/**
 * Reviews (#reviews): editorial rating bar (cells split by ink hairlines) and three quote
 * cards in one bordered grid, each with a numbered sakura chip.
 */
export function Reviews() {
  return (
    <Section id="reviews" jp="声">
      <div className="lg:pr-8">
        <Eyebrow jp="声">Відгуки</Eyebrow>
        <h2 className={`mt-3 max-w-2xl ${H2}`}>Що кажуть батьки після наших поїздок</h2>

        <div className="mt-8 inline-flex flex-wrap divide-y divide-ink border border-ink bg-paper sm:divide-x sm:divide-y-0">
          {RATINGS.map((rating) => (
            <div
              key={rating.value}
              role="group"
              aria-label={rating.ariaLabel}
              className="flex w-full items-center gap-4 px-6 py-4 sm:w-auto"
            >
              <span aria-hidden="true" className="text-3xl font-extrabold">
                {rating.value}
              </span>
              <div aria-hidden="true" className="text-xs">
                <p className="m-0 font-mono font-semibold tracking-wider uppercase">
                  {rating.source}
                </p>
                <p className="mt-0.5 mb-0 text-muted">{rating.note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-l border-ink bg-paper md:grid-cols-3">
          {QUOTES.map((quote, i) => (
            <figure
              key={quote.author}
              className="m-0 flex flex-col justify-between border-r border-b border-ink p-7"
            >
              <div>
                <span className="ed-chip">{String(i + 1).padStart(2, "0")}</span>
                <blockquote className="mx-0 mt-5 mb-0 text-sm leading-relaxed text-ink/90 sm:text-base">
                  «{quote.text}»
                </blockquote>
              </div>
              <figcaption className="mt-6 border-t border-gridline pt-4 font-mono text-xs tracking-wider text-muted uppercase">
                — {quote.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
