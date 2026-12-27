import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useReplayWhenHydrated } from "@/lib/prehydration";
import { isValidEmail, submitSubscribe, type SubscribePlacement } from "@/lib/subscribe";

/* ---------- Copy (Dima, 15.12.2026; no word about how often letters come) */

const COPY = {
  title: "Підпишіться на розсилку PointCamp",
  text: "Першими дізнавайтеся, коли відкриваємо набір, і читайте корисне про подорожі. Відписатися можна будь-коли.",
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
 *
 * No <input> is on the page until the visitor taps the block: a button that looks like the
 * field stands in its place. The Instagram in-app browser autofills every field of the page
 * and, while a lead was being filled, scrolled down to this one, readOnly or not (Dima's
 * iPhone, 21.12.2026). The first tap mounts the real field and focuses it inside the same tap
 * (the iOS keyboard needs that); going anywhere else removes it and keeps the typed text.
 * Never render a field here by default.
 */
export function Subscribe({ placement }: { placement: SubscribePlacement }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const sendingRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const openFieldRef = useRef<HTMLButtonElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  useReplayWhenHydrated(openFieldRef);
  useReplayWhenHydrated(submitRef);

  const dark = placement === "footer";
  const id = `subscribe-${placement}`;
  const Heading = placement === "price" ? "h3" : "p";

  useEffect(() => {
    if (!open || status === "submitting" || status === "success") return;
    const onOutside = (event: Event) => {
      if (event.target instanceof Node && !formRef.current?.contains(event.target)) {
        setDraft(inputRef.current?.value ?? "");
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onOutside, true);
    document.addEventListener("focusin", onOutside, true);
    return () => {
      document.removeEventListener("pointerdown", onOutside, true);
      document.removeEventListener("focusin", onOutside, true);
    };
  }, [open, status]);

  /** Synchronous on purpose: iOS opens the keyboard only for a focus() inside the tap. */
  function openField(event: MouseEvent) {
    // The submit button turns into type="submit" during this very click: do not submit yet.
    event.preventDefault();
    flushSync(() => setOpen(true));
    inputRef.current?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sendingRef.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();

    const message = !email ? COPY.emailEmpty : isValidEmail(email) ? undefined : COPY.emailInvalid;
    setError(message);
    if (message) {
      inputRef.current?.focus();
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
        <p
          className={`m-0 text-sm leading-relaxed sm:text-base ${dark ? "text-paper/65" : "text-muted"}`}
        >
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
          data-ready=""
          method="post"
          noValidate
          onSubmit={onSubmit}
          aria-labelledby={`${id}-title`}
          className={`flex w-full flex-col gap-2 ${placement === "hero" ? "mt-4" : ""} ${dark ? "lg:w-auto lg:min-w-[440px]" : ""}`}
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className={`ed-field sm:flex-1${error ? " ed-field--error" : ""}`}>
              {open && (
                <label htmlFor={`${id}-field`} className="sr-only">
                  {COPY.label}
                </label>
              )}
              {open ? (
                <input
                  ref={inputRef}
                  id={`${id}-field`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  defaultValue={draft}
                  placeholder={COPY.placeholder}
                  aria-invalid={error ? true : false}
                  aria-describedby={error ? `${id}-msg` : undefined}
                  className={dark ? "!border-paper !bg-paper" : undefined}
                  onInput={() => {
                    if (error) setError(undefined);
                    if (status === "error") setStatus("idle");
                  }}
                />
              ) : (
                <button
                  ref={openFieldRef}
                  data-replay
                  type="button"
                  aria-label={draft ? `${COPY.label}: ${draft}` : COPY.label}
                  className={`sb-open ${draft ? "" : "is-empty"} ${dark ? "!border-paper !bg-paper" : ""}`}
                  onClick={openField}
                >
                  {draft || COPY.placeholder}
                </button>
              )}
            </div>
            <button
              ref={submitRef}
              data-replay
              type={open ? "submit" : "button"}
              onClick={open ? undefined : openField}
              className={`ed-btn ed-btn--sm flex-none ${dark ? "[--sh:var(--paper)]" : ""}`}
              disabled={status === "submitting"}
            >
              {status === "submitting" ? COPY.submitting : COPY.submit}
            </button>
          </div>
          {error && (
            <span id={`${id}-msg`} role="alert" className={`ed-msg${dark ? " !text-sakura" : ""}`}>
              {error}
            </span>
          )}
          {/* Honeypot: invisible to people, left empty by them; bots tend to fill it. */}
          {open && (
            <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
              <input
                id={`${id}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
          )}
        </form>
      )}
    </div>
  );
}
