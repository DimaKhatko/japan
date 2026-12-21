import { useRef, useState, type FormEvent } from "react";
import { useReplayWhenHydrated } from "@/lib/prehydration";
import { isValidEmail, submitSubscribe, type SubscribePlacement } from "@/lib/subscribe";
import { SUBSCRIBE_FIELD } from "@/lib/subscribe-guard";

/* ---------- Copy (Dima, 15.12.2026; no word about how often letters come) */

const COPY = {
  title: "Підпишіться на розсилку PointCamp",
  text: "Першими дізнавайтеся, коли відкриваємо набір, і читайте корисне про дитячі поїздки. Відписатися можна будь-коли.",
  label: "E-mail",
  placeholder: "ваш e-mail",
  submit: "Підписатися",
  submitting: "Надсилаємо…",
  success: "Дякуємо! Ви в розсилці PointCamp.",
  emailEmpty: "Вкажіть e-mail.",
  emailInvalid: "Перевірте e-mail, наприклад olena@gmail.com.",
  sendError: "Не вдалося підписатися. Спробуйте ще раз.",
};

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Newsletter form (Neo-Tokyo Editorial): e-mail in a square ink field + ink pill button.
 * Placements: `hero` (teaser, a paper box under the Telegram / Instagram buttons),
 * `price` (full page, after «Оплачується окремо») and `footer` (on ink, above the bottom
 * line). Honeypot `website`; states idle → submitting → success | error. Sending:
 * submitSubscribe() in src/lib/subscribe.ts. A submit before hydration is held by the
 * inline guard and replayed (src/lib/prehydration.ts).
 */
export function Subscribe({ placement }: { placement: SubscribePlacement }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const sendingRef = useRef(false);
  useReplayWhenHydrated(formRef);

  const dark = placement === "footer";
  const id = `subscribe-${placement}`;
  const Heading = placement === "price" ? "h3" : "p";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("subscriber") ?? "").trim();

    const message = !email ? COPY.emailEmpty : isValidEmail(email) ? undefined : COPY.emailInvalid;
    setError(message);
    if (message) {
      form.querySelector<HTMLElement>(`#${id}-field`)?.focus();
      return;
    }
    // Honeypot filled: a bot. Pretend success, send nothing.
    if (String(data.get("website") ?? "").trim()) {
      setStatus("success");
      return;
    }

    sendingRef.current = true;
    setStatus("submitting");
    const result = await submitSubscribe(email, placement);
    sendingRef.current = false;
    if (result.ok) {
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    } else {
      setStatus("error");
      setError(COPY.sendError);
    }
  }

  const wrapper = {
    hero: "mt-6 max-w-xl border border-ink bg-paper p-5 sm:p-6",
    price: "mt-12 flex flex-col gap-5 border border-ink bg-paper p-6 sm:p-8",
    footer:
      "mt-12 flex flex-col gap-5 border-t border-paper/15 pt-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10",
  }[placement];

  return (
    <div className={wrapper}>
      <div className="flex max-w-xl flex-col gap-2">
        <Heading
          id={`${id}-title`}
          className={`m-0 font-bold ${placement === "price" ? "text-2xl" : "text-lg sm:text-xl"}`}
        >
          {COPY.title}
        </Heading>
        <p className={`m-0 text-sm leading-relaxed sm:text-base ${dark ? "text-paper/65" : "text-muted"}`}>
          {COPY.text}
        </p>
      </div>

      {status === "success" ? (
        <p
          ref={successRef}
          tabIndex={-1}
          role="status"
          className={`mt-4 mb-0 text-base font-bold lg:mt-0 ${dark ? "text-sakura" : ""}`}
        >
          <span className={dark ? "" : "bg-sakura px-1"}>{COPY.success}</span>
        </p>
      ) : (
        <form
          ref={formRef}
          method="post"
          noValidate
          onSubmit={onSubmit}
          aria-labelledby={`${id}-title`}
          className={`flex w-full flex-col gap-2 ${placement === "hero" ? "mt-4" : ""} ${dark ? "lg:w-auto lg:min-w-[440px]" : ""}`}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className={`ed-field sm:flex-1${error ? " ed-field--error" : ""}`}>
              <label htmlFor={`${id}-field`} className="sr-only">
                {COPY.label}
              </label>
              <input
                {...{ [SUBSCRIBE_FIELD]: "" }}
                id={`${id}-field`}
                name="subscriber"
                type="text"
                inputMode="email"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                readOnly
                autoComplete="off"
                placeholder={COPY.placeholder}
                aria-invalid={error ? true : false}
                aria-describedby={error ? `${id}-msg` : undefined}
                className={dark ? "!border-paper !bg-paper" : undefined}
                onInput={() => {
                  if (error) setError(undefined);
                  if (status === "error") setStatus("idle");
                }}
              />
            </div>
            <button
              type="submit"
              className={`ed-btn flex-none ${dark ? "ed-btn--ghost" : ""}`}
              disabled={status === "submitting"}
            >
              {status === "submitting" ? COPY.submitting : COPY.submit}
            </button>
          </div>
          {error && (
            <span
              id={`${id}-msg`}
              role="alert"
              className={`ed-msg${dark ? " !text-sakura" : ""}`}
            >
              {error}
            </span>
          )}
          {/* Honeypot: invisible to people, left empty by them; bots tend to fill it. */}
          <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
            <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
        </form>
      )}
    </div>
  );
}
