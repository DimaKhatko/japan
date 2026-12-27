import lizaVideo from "@/assets/japan/video/review-liza.mp4";
import { VideoReview } from "./VideoReview";
import { Arrow, Eyebrow, H2, LEAD, Mark, Photo, Section } from "./ui";

/* ---------- Copy and data (edit here) */

const RATINGS: { value: string; source: string; note: string; href: string }[] = [
  {
    value: "4,8",
    source: "Google Maps",
    note: "17 відгуків",
    href: "https://maps.google.com/?cid=3753526991960920721",
  },
  {
    value: "98%",
    source: "рекомендують",
    note: "відгуки у Facebook",
    href: "https://www.facebook.com/pointcamp/reviews",
  },
];

type Quote = {
  text: string;
  author: string;
  trip: string;
  photo?: string;
  alt?: string;
  /** object-position of the photo, so that faces stay in the frame. */
  crop?: string;
};

/**
 * Real parent reviews, verbatim (including smileys and emoji). Never edit or correct them.
 * Same set, order and trip dates as on the summer Japan landing (Dima, 20–23.12.2026).
 */
const PHOTO_QUOTES: Quote[] = [
  {
    text: "Добрий день, Дмитро. Дуже дякую за неймовірну подорож до далекої Японії, за новий безцінний досвід, що отримав мій син. Дитина приїхала не тільки з новими враженнями та почуттями, а й з новою мотивацією до життя.",
    author: "Мама учасника",
    trip: "Японія, березень 2026",
    photo: "photo-review-6",
    alt: "Учасники поїздки в Кіото, позаду пагода",
    crop: "object-[50%_48%]",
  },
  {
    text: "Хлопці, від нашої родини вам велика подяка) Андрій у дикому захопленні від поїздки) я такого щасливого сина давно не бачила)",
    author: "Мама Андрія",
    trip: "Японія, березень 2026",
    photo: "photo-review-3",
    alt: "Учасники поїздки з японцем біля його закладу",
    crop: "object-[50%_12%]",
  },
];
const TEXT_QUOTES: Quote[] = [
  {
    text: "Добрий вечір! Сьогодні отримали дуже приємний сюрприз у вигляді фото, Костя щасливий, а ми ще раз безмежно вам вдячні за прекрасну та незабутню подорож до Японії ❤️🙏",
    author: "Батьки Кості",
    trip: "Японія, березень 2026",
  },
  {
    text: "Хороша організація, класна команда. Вдячна за підхід і турботу про сина",
    author: "Уляна, мама Матвія",
    trip: "Японія, жовтень 2026",
  },
  {
    text: "Вже другий тиждень розповідає щось нове",
    author: "Ольга, мама Юлії",
    trip: "Японія, жовтень 2026",
  },
];

/** Width of a card in the phone strip; from lg the grid sets it. */
const CARD = "w-[80vw] max-w-[330px] flex-none snap-start lg:w-auto lg:max-w-none";

function QuoteCard({ quote, className }: { quote: Quote; className: string }) {
  return (
    <figure className={`m-0 flex flex-col border border-ink bg-paper ${CARD} ${className}`}>
      {quote.photo && (
        <Photo
          name={quote.photo}
          alt={quote.alt ?? ""}
          sizes="(min-width: 1024px) 420px, 330px"
          className="h-[150px] flex-none border-b border-ink lg:h-[230px]"
          imgClassName={quote.crop}
        />
      )}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <blockquote className="m-0 text-base leading-relaxed text-ink/90">
          «{quote.text}»
        </blockquote>
        <figcaption className="mt-5 border-t border-gridline pt-4 text-[15px] font-semibold">
          {quote.author}
          <span className="block text-sm font-normal text-muted">{quote.trip}</span>
        </figcaption>
      </div>
    </figure>
  );
}

/**
 * Reviews (#reviews), as on the summer landing: rating chips that open the source, photo
 * quotes, the video review and text quotes, then the first request button after the hero. One
 * swipe strip below lg, a 12-column grid from lg.
 */
export function Reviews() {
  return (
    <Section id="reviews" jp="声">
      <div className="lg:pr-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow jp="声">Відгуки</Eyebrow>
            <h2 className={`mt-3 max-w-2xl ${H2}`}>
              Що про нас кажуть після <Mark>Японії</Mark>
            </h2>
          </div>
          <div className="grid w-full flex-none grid-cols-2 self-start border border-ink bg-paper sm:flex sm:w-auto lg:self-auto">
            {RATINGS.map((rating, i) => (
              <a
                key={rating.source}
                href={rating.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-col gap-1 p-4 text-ink no-underline transition-colors sm:flex-row sm:items-center sm:gap-4 sm:px-5 [@media(hover:hover)]:hover:bg-sakura/30 ${i ? "border-l border-ink" : ""}`}
              >
                <span className="text-3xl leading-none font-extrabold">{rating.value}</span>
                <span className="text-sm leading-tight font-semibold whitespace-nowrap">
                  {rating.source} <span aria-hidden="true">↗</span>
                  <span className="block text-[13px] font-normal text-muted">{rating.note}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* After the ratings: they cover all PointCamp programmes, the quotes only Japan. */}
        <p className={`mt-7 text-balance lg:mt-10 ${LEAD}`}>
          Це відгуки про наші дитячі поїздки 2026 року.
        </p>

        <div
          role="region"
          aria-label="Відгуки, гортайте вбік"
          tabIndex={0}
          className="ed-noscroll -mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:mt-6 lg:grid lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:px-0"
        >
          <QuoteCard quote={PHOTO_QUOTES[0]} className="lg:col-span-5" />
          <div className="w-[270px] flex-none snap-start lg:col-span-3 lg:w-auto lg:max-w-none">
            <VideoReview
              id="review_liza"
              src={lizaVideo}
              poster="photo-review-video-liza"
              posterAlt="Ліза, учасниця поїздки до Японії, з бейджем PointCamp"
              name="Ліза, учасниця"
              trip="Японія, 2026"
              length="0:24"
            />
          </div>
          <QuoteCard quote={PHOTO_QUOTES[1]} className="lg:col-span-4" />
          <QuoteCard quote={TEXT_QUOTES[0]} className="lg:col-span-4" />
          {/* The two short quotes share one column of the phone strip: alone each card was half empty. */}
          <div className="flex w-[80vw] max-w-[330px] flex-none snap-start flex-col gap-4 lg:contents">
            {TEXT_QUOTES.slice(1).map((quote) => (
              <QuoteCard
                key={quote.author}
                quote={quote}
                className="w-full! flex-1! lg:col-span-4 lg:w-auto!"
              />
            ))}
          </div>
        </div>

        <a className="ed-btn ed-pulse mt-8 w-full sm:w-auto lg:mt-10" href="#form">
          Залишити заявку <Arrow />
        </a>
      </div>
    </Section>
  );
}
