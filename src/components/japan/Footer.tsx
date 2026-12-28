import { CONTRACT_URL, SITE_STAGE, TRIP_DATES } from "@/lib/trip";
import { Logo } from "./Logo";
import { Subscribe } from "./Subscribe";

/* ---------- Copy and data (edit here) */

const COPY = {
  motto: "Весна в Японії.",
  description:
    SITE_STAGE === "teaser"
      ? "Сімейна подорож до Японії навесні 2027. Програма зʼявиться на цій сторінці."
      : `Сімейна подорож до Японії: Токіо, Фудзі, Осака, Кіото, Нара. ${TRIP_DATES}.`,
  copyright: "© PointCamp, 2011–2026",
  contract: { href: CONTRACT_URL, text: "Публічний договір" },
  privacy: {
    href: "https://drive.google.com/file/d/1X53n_B0ZC4F87UTKorWTiP-pTQzzflGD/preview",
    text: "Обробка персональних даних",
  },
};

const SECTIONS: { href: string; text: string }[] = [
  { href: "#highlights", text: "Що чекає" },
  { href: "#why", text: "Хто ми" },
  { href: "#reviews", text: "Відгуки" },
  { href: "#route", text: "Маршрут" },
  { href: "#program", text: "Програма" },
  { href: "#price", text: "Вартість" },
  { href: "#faq", text: "Питання" },
];

/** 24×24 stroke icons (the same set as on the summer Japan landing). */
const ICON = {
  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
  telegram: "M22 2 11 13M22 2 15 22 11 13 2 9 22 2z",
  viber:
    "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z",
  whatsapp: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7 12 12 2 7",
};

const CONTACTS: { href: string; text: string; icon: string }[] = [
  { href: "tel:+380992217373", text: "+38 099 221 73 73", icon: ICON.phone },
  { href: "tel:+380662217373", text: "+38 066 221 73 73", icon: ICON.phone },
  { href: "https://t.me/Point_camp_Yana", text: "Telegram", icon: ICON.telegram },
  { href: "viber://chat?number=%2B380992217373", text: "Viber", icon: ICON.viber },
  { href: "https://wa.me/380992217373", text: "WhatsApp", icon: ICON.whatsapp },
  { href: "mailto:contact@pointcamp.com.ua", text: "contact@pointcamp.com.ua", icon: ICON.mail },
];

const SOCIALS: { href: string; text: string }[] = [
  { href: "https://www.instagram.com/point_camp", text: "Instagram" },
  { href: "https://facebook.com/pointcamp", text: "Facebook" },
  { href: "https://t.me/pointcamp", text: "Telegram-канал" },
];

/** The only place where other programmes are mentioned. */
const OTHER_PROGRAMS: { href: string; text: string }[] = [
  { href: "https://japan.pointcamp.com.ua/", text: "Літо в Японії для підлітків" },
  { href: "https://korea.pointcamp.com.ua/", text: "Весняні канікули в Кореї" },
  { href: "https://family.pointcamp.com.ua/", text: "Сімейний кемп у Хорватії" },
  { href: "https://croatia.pointcamp.com.ua/", text: "Дитячий кемп у Хорватії" },
  { href: "https://winter.pointcamp.com.ua/", text: "Зимовий кемп у Словаччині" },
];

/** http(s) links open in a new tab; anchors, tel:, viber: and mailto: stay in this one. */
const linkTarget = (href: string) =>
  /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

const HEADING = "m-0 font-mono text-xs font-normal tracking-wider text-sakura uppercase";
const LINK = "text-paper/75 no-underline transition-colors hover:text-paper";

function LinkList({
  items,
  className = "",
}: {
  items: { href: string; text: string; icon?: string }[];
  className?: string;
}) {
  return (
    <ul className={`mt-4 mb-0 list-none space-y-2.5 p-0 text-sm ${className}`}>
      {items.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            {...linkTarget(item.href)}
            className={`${LINK} inline-flex items-center gap-3`}
          >
            {item.icon && (
              <span
                aria-hidden="true"
                className="flex size-8 flex-none items-center justify-center border border-paper/25 text-sakura"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={item.icon} />
                </svg>
              </span>
            )}
            {item.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Footer on ink: brand column, sections, contacts, socials as bordered mono chips, other
 * programmes, the contract and personal-data links. Phones: contacts come first and «Розділи» last,
 * in two columns (the burger menu has the same links). No room is kept for the dock: it is
 * hidden from the form on. The teaser has no «Розділи» column.
 */
export function Footer() {
  return (
    <footer className="ed-cv relative overflow-hidden bg-ink text-paper [--cv-h:1500px] md:[--cv-h:1000px] lg:[--cv-h:680px]">
      <span
        lang="ja"
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-2 font-jp text-[300px] leading-none font-bold text-paper/5 select-none sm:text-[420px]"
      >
        春
      </span>
      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:px-10">
        <div
          className={`grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12 ${SITE_STAGE === "full" ? "lg:grid-cols-[1.4fr_0.8fr_1.1fr_1.1fr]" : "lg:grid-cols-[1.4fr_1.1fr_1.1fr]"}`}
        >
          <div>
            <Logo label="PointCamp" className="text-paper [--logo-h:28px]" />
            <p className="mt-5 mb-0 text-base font-semibold">
              <span lang="ja" className="font-jp">
                春の日本
              </span>{" "}
              · {COPY.motto}
            </p>
            <p className="mt-3 mb-0 max-w-xs text-sm leading-relaxed text-paper/65">
              {COPY.description}
            </p>
          </div>

          {/* The teaser has no sections to link to. */}
          {SITE_STAGE === "full" && (
            <div className="max-md:order-last">
              <h3 className={HEADING}>Розділи</h3>
              <LinkList items={SECTIONS} className="max-md:columns-2" />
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

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-paper/15 pt-6 text-sm text-paper/55 sm:flex-row sm:items-center">
          <span>{COPY.copyright}</span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            {[COPY.contract, COPY.privacy].map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...linkTarget(link.href)}
                className="text-paper/65 underline underline-offset-4 hover:text-paper"
              >
                {link.text}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
