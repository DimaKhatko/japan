import {
  ADVANCE_TEXT,
  DEPARTURE_TRANSFER_EUR,
  FLIGHT_FROM_EUR,
  MAX_GROUP_SIZE,
  PARTICIPANT_AGE,
  POCKET_MONEY_EUR,
  PRICE_TEXT,
  TRIP_DATES,
  TRIP_DAYS,
  TRIP_NIGHTS,
  TRIP_ROUTE,
  VISA_EUR,
} from "@/lib/trip";

/*
 * FAQ copy (edit here). Faq.tsx renders it; the JSON-LD FAQPage in src/routes/index.tsx
 * reads the same array. Every amount, age and group size is a trip.ts constant.
 * PROVISIONAL: short answers until Dima sends the final facts (see CLAUDE.md, Pending).
 */
export const FAQ: { question: string; answer: string }[] = [
  {
    question: "Скільки коштує поїздка і що входить у вартість?",
    answer: `${PRICE_TEXT} з учасника. У вартість входять проживання у двомісних номерах (готелі 3–4 зірки), транспорт у Японії, вхідні квитки за програмою, страхування і команда PointCamp на всьому маршруті. Окремо оплачуються переліт (від ${FLIGHT_FROM_EUR} €), оформлення візи (${VISA_EUR} €), дорога до міста вильоту (близько ${DEPARTURE_TRANSFER_EUR} €) і кишенькові витрати (близько ${POCKET_MONEY_EUR} €).`,
  },
  {
    question: "Для кого ця поїздка?",
    answer: `Для батьків із дітьми ${PARTICIPANT_AGE}: ви їдете разом із дитиною. У групі до ${MAX_GROUP_SIZE} учасників.`,
  },
  {
    question: "Які дати і скільки триває поїздка?",
    answer: `У Японії ми ${TRIP_DATES}: ${TRIP_DAYS} днів і ${TRIP_NIGHTS} ночей. Дати виїзду з України та повернення залежать від рейсу — повідомимо їх разом із варіантами перельоту.`,
  },
  {
    question: "Який маршрут?",
    answer: `${TRIP_ROUTE}. Пʼять ночей у Токіо, одна біля озера Кавагутіко з видом на Фудзі та три в Кіото. Між містами їдемо автобусом і сінкансеном.`,
  },
  {
    question: "Де ми живемо?",
    answer:
      "У готелях 3–4 зірки європейського стандарту, у двомісних номерах. Назви готелів надішлемо після бронювання.",
  },
  {
    question: "Чи потрібна віза?",
    answer: `Так, громадянам України потрібна віза до Японії. Ми допомагаємо з документами. Оформлення візи — ${VISA_EUR} €, оплачується окремо.`,
  },
  {
    question: "Хто супроводжує групу?",
    answer:
      "Команда PointCamp їде з групою на всьому маршруті й бере на себе організацію: готелі, переїзди, квитки та програму.",
  },
  {
    question: "Як відбувається оплата?",
    answer: `Місце бронюється авансом: ${ADVANCE_TEXT}. Решту суми та строки оплати узгоджуємо під час бронювання.`,
  },
];
