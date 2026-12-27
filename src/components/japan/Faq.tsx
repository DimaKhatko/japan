import { FAQ_GROUPS } from "@/lib/faq";
import { Eyebrow, H2, Mark, Section } from "./ui";

/**
 * FAQ (#faq) in topic tabs, as on the summer Japan landing. Radio inputs + labels, no JS: the
 * tabs work before hydration and every answer is in the prerendered HTML. Phones: a three-part
 * switch above the questions; from lg a vertical list with counts under the sticky heading.
 * Native <details>, the first question of the first tab is open.
 */
export function Faq() {
  return (
    <Section id="faq" jp="質問">
      <div className="ed-tabs grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10 lg:pr-8">
        {FAQ_GROUPS.map((group, i) => (
          <input
            key={group.id}
            type="radio"
            name="faq-topic"
            id={`faq-${group.id}`}
            defaultChecked={i === 0}
            className="sr-only"
          />
        ))}

        <div className="lg:sticky lg:top-10 lg:col-span-5">
          <Eyebrow jp="質問">Питання</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            Питання, які <Mark>нам ставлять</Mark>
          </h2>
          <div className="mt-7 grid grid-cols-3 border border-ink bg-paper lg:max-w-sm lg:grid-cols-1">
            {FAQ_GROUPS.map((group, i) => (
              <label
                key={group.id}
                htmlFor={`faq-${group.id}`}
                className={`ed-tab ${i ? "border-l border-ink lg:border-t lg:border-l-0" : ""}`}
              >
                <span>
                  {group.title}
                  {group.rest && <span className="hidden lg:inline"> {group.rest}</span>}
                </span>
                <span className="ed-tab__n">{group.items.length}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          {FAQ_GROUPS.map((group, g) => (
            <div
              key={group.id}
              className="ed-tabpanel divide-y divide-ink border-y border-ink"
              data-tab={group.id}
            >
              {group.items.map((item, i) => (
                <details key={item.question} className="ed-faq group" open={g === 0 && i === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-5 py-5">
                    <span className="text-lg leading-snug font-bold sm:text-xl">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ed-plus flex size-8 flex-none items-center justify-center rounded-full border border-ink font-mono text-lg group-open:bg-sakura"
                    >
                      +
                    </span>
                  </summary>
                  <p className="whitespace-pre-line mt-0 mb-0 pr-10 pb-6 text-base leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
