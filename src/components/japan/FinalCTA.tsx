import { Eyebrow, H2, Marginalia, Mark } from "./ui";
import { LeadForm } from "./LeadForm";

/**
 * Final CTA (#contact) with the lead form (#form): centred 576 px column, a soft sakura
 * glow behind the heading, the form in a registered frame.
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

      <div className="relative mx-auto max-w-xl">
        <div className="text-center">
          <Eyebrow jp="連絡">Заявка</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>
            Хочете поїхати з нами до <Mark>Японії</Mark>?
          </h2>
          <p className="mt-4 mb-0 text-sm text-muted sm:text-base">
            Залиште заявку — ми зателефонуємо, відповімо на ваші запитання й розкажемо про перший
            крок: документи на візу.
          </p>
        </div>

        <div className="mt-10">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
