import { FAQ } from "@/lib/faq";
import { Eyebrow, H2, LEAD, Section } from "./ui";

/**
 * FAQ (#faq), between Moments and the lead form. Native <details> (first one open), no JS
 * accordion, so every answer is in the prerendered HTML for crawlers and AI search.
 * Below lg: one column. From lg: 5 / 7 columns, the left one sticks under the header.
 * Rows are split by ink hairlines; the round plus turns into a cross when open.
 */
export function Faq() {
  return (
    <Section id="faq" jp="質問">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:pr-8">
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <Eyebrow jp="質問">Питання</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>Часті питання</h2>
          <p className={`mt-4 ${LEAD}`}>
            Не знайшли відповіді?{" "}
            <a href="#form" className="font-semibold text-ink underline underline-offset-4">
              Залиште заявку
            </a>{" "}
            — ми зателефонуємо й усе розповімо.
          </p>
        </div>

        <div className="divide-y divide-ink border-y border-ink lg:col-span-7">
          {FAQ.map((item, i) => (
            <details key={item.question} className="ed-faq group" open={i === 0}>
              <summary className="flex cursor-pointer items-center justify-between gap-5 py-5">
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg leading-snug font-bold sm:text-xl">{item.question}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="ed-plus flex size-8 flex-none items-center justify-center rounded-full border border-ink font-mono text-lg group-open:bg-sakura"
                >
                  +
                </span>
              </summary>
              <p className="mt-0 mb-0 pr-12 pb-6 pl-8 text-sm leading-relaxed text-muted sm:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
