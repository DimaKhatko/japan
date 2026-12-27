import { Eyebrow, H2, Marginalia, Mark } from "./ui";

/** What happens after the request (Dima, 20.12.2026: PointCamp phones every lead). */
const STEPS = ["Залишаєте контакти", "Телефонуємо вам протягом доби", "Обговорюємо всі деталі"];

import { LeadForm } from "./LeadForm";

/**
 * Final CTA (#contact) with the lead form (#form): heading and the three next steps on the left,
 * the form in a registered frame on the right (below on phones), a soft sakura glow behind.
 */
export function FinalCTA() {
  return (
    <section
      id="contact"
      data-section="contact"
      className="relative overflow-hidden px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <Marginalia>連絡</Marginalia>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[520px] max-w-full -translate-x-1/2 rounded-full bg-sakura/35 blur-3xl"
      />

      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12 lg:pr-8">
        <div className="lg:col-span-5">
          <Eyebrow jp="連絡">Заявка</Eyebrow>
          <h2 data-form-heading="" className={`mt-3 ${H2}`}>
            Хочете поїхати з&nbsp;нами до <Mark>Японії</Mark>?
          </h2>
          <ol className="mt-7 mb-0 list-none space-y-3.5 p-0">
            {STEPS.map((step, i) => (
              <li key={step} className="flex items-center gap-4 text-base font-semibold sm:text-lg">
                <span className="flex size-9 flex-none items-center justify-center rounded-full border border-ink bg-paper text-sm">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
