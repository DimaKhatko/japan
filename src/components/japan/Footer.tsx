import { SITE_STAGE, TRIP_DATES } from "@/lib/trip";
import { Logo } from "./Logo";
import { Subscribe } from "./Subscribe";

/* ---------- Copy and data (edit here) */

const COPY = {
  motto: "Подорож, яку згадуватимуть усією родиною.",
  description:
    SITE_STAGE === "teaser"
      ? "Сімейна подорож до Японії навесні 2027. Програма зʼявиться на цій сторінці."
      : `Сімейна подорож до Японії: Токіо, Кавагутіко, Кіото. ${TRIP_DATES}.`,
  copyright: "© 2026 PointCamp. Усі права захищені.",
  privacy: {
    href: "https://drive.google.com/file/d/16D4I7OvCw2L4-G1QejjEtVx3G4P448ob/preview",
    text: "Обробка персональних даних",
  },
};

const SECTIONS: { href: string; text: string }[] = [
  { href: "#about", text: "Про подорож" },
  { href: "#why", text: "Чому з нами" },
  { href: "#route", text: "Маршрут" },
  { href: "#program", text: "Програма" },
  { href: "#price", text: "Вартість" },
  { href: "#faq", text: "Питання" },
];

const CONTACTS: { href: string; text: string }[] = [
  { href: "tel:+380992217373", text: "+38 099 221 73 73" },
  { href: "tel:+380662217373", text: "+38 066 221 73 73" },
  { href: "https://t.me/point_camp", text: "Telegram" },
  { href: "viber://chat?number=%2B380662217373", text: "Viber" },
  { href: "https://wa.me/380662217373", text: "WhatsApp" },
  { href: "mailto:contact@pointcamp.com.ua", text: "contact@pointcamp.com.ua" },
];

const SOCIALS: { href: string; text: string }[] = [
  { href: "https://www.instagram.com/point_camp", text: "Instagram" },
  { href: "https://facebook.com/pointcamp", text: "Facebook" },
  { href: "https://t.me/pointcamp", text: "Telegram-канал" },
];

/** The only place where other programmes are mentioned. */
const OTHER_PROGRAMS: { href: string; text: string }[] = [
  { href: "https://korea.pointcamp.com.ua/", text: "Весняні канікули в Кореї" },
  { href: "https://croatia.pointcamp.com.ua/", text: "Літній табір у Хорватії" },
  { href: "https://winter.pointcamp.com.ua/", text: "Зимовий табір у Словаччині" },
];

/** http(s) links open in a new tab; anchors, tel:, viber: and mailto: stay in this one. */
const linkTarget = (href: string) =>
  /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

const HEADING = "m-0 font-mono text-[11px] font-normal tracking-widest text-sakura uppercase";
const LINK = "text-paper/75 no-underline transition-colors hover:text-paper";

function LinkList({ items }: { items: { href: string; text: string }[] }) {
  return (
    <ul className="mt-4 mb-0 list-none space-y-2.5 p-0 text-sm">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} {...linkTarget(item.href)} className={LINK}>
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Footer on ink: brand column, sections, contacts, socials as bordered mono chips, other
 * programmes and the personal-data link. On the full page, extra bottom padding below md
 * leaves room for the floating dock; on the teaser there is no «Розділи» column.
 */
export function Footer() {
  return (
    <footer
      className={`ed-cv bg-ink text-paper [--cv-h:1250px] md:pb-12 md:[--cv-h:1000px] lg:[--cv-h:680px] ${SITE_STAGE === "full" ? "pb-24" : "pb-12"}`}
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div
          className={`grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12 ${SITE_STAGE === "full" ? "lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.1fr]" : "lg:grid-cols-[1.4fr_1.1fr_1.1fr]"}`}
        >
          <div>
            <Logo label="PointCamp" className="text-paper [--logo-h:28px]" />
            <p className="mt-5 mb-0 text-base font-semibold">
              <span lang="ja" className="font-jp">
                心に残る旅
              </span>{" "}
              · {COPY.motto}
            </p>
            <p className="mt-3 mb-0 max-w-xs text-sm leading-relaxed text-paper/65">
              {COPY.description}
            </p>
          </div>

          {/* The teaser has no sections to link to. */}
          {SITE_STAGE === "full" && (
            <div>
              <h3 className={HEADING}>Розділи</h3>
              <LinkList items={SECTIONS} />
            </div>
          )}

          <div>
            <h3 className={HEADING}>Контакти</h3>
            <LinkList items={CONTACTS} />
          </div>

          <div>
            <h3 className={HEADING}>Соцмережі</h3>
            <ul className="mt-4 mb-0 flex list-none flex-wrap gap-2.5 p-0 font-mono text-xs uppercase">
              {SOCIALS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    {...linkTarget(item.href)}
                    className="block border border-paper/25 px-3.5 py-2 text-paper no-underline transition-colors hover:border-sakura hover:text-sakura"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className={`mt-8 ${HEADING}`}>Інші програми</h3>
            <LinkList items={OTHER_PROGRAMS} />
          </div>
        </div>

        <Subscribe placement="footer" />

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-paper/15 pt-6 font-mono text-[11px] text-paper/55 sm:flex-row sm:items-center">
          <span>{COPY.copyright}</span>
          <a
            href={COPY.privacy.href}
            {...linkTarget(COPY.privacy.href)}
            className="text-paper/65 underline underline-offset-4 hover:text-paper"
          >
            {COPY.privacy.text}
          </a>
        </div>
      </div>
    </footer>
  );
}
