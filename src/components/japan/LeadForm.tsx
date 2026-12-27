import { useRef, useState, type FormEvent } from "react";
import { PRICE_TEXT, TG_CONFIRM_READY, TG_CONFIRM_URL, TRIP_DATES } from "@/lib/trip";
import { Arrow, Reg, prefersReducedMotion } from "./ui";
import { submitLead, type LeadData } from "@/lib/lead";
import { useReplayWhenHydrated } from "@/lib/prehydration";
import { TapField, useTapForm } from "@/lib/tap-field";

/* ---------- Copy (edit here) */

/** Personal-data document (same link as in the footer reference). */
const PRIVACY_URL = "https://drive.google.com/file/d/16D4I7OvCw2L4-G1QejjEtVx3G4P448ob/preview";

/** Fallbacks offered when sending fails (same contacts as in the footer). */
const TELEGRAM_URL = "https://t.me/Point_camp_Yana";
const PHONE = { href: "tel:+380992217373", text: "+38 099 221 73 73" };

const COPY = {
  submit: "Залишити заявку",
  submitting: "Надсилаємо…",
  sendError: {
    title: "Не вдалося надіслати заявку",
    text: "Спробуйте ще раз, зателефонуйте або напишіть нам у Telegram — відповімо швидко.",
    call: "Подзвонити:",
    telegram: "Написати в Telegram",
    retry: "Спробувати ще раз",
  },
  success: {
    title: "Дякуємо! Заявку отримали.",
    telegramText: "Отримайте підтвердження заявки й деталі поїздки до Японії в Telegram.",
    telegram: "Підтвердити в Telegram",
    text: "Зателефонуємо вам протягом доби, відповімо на запитання й розповімо про наступні кроки.",
    another: "Залишити ще одну заявку",
  },
  errors: {
    name: "Вкажіть імʼя.",
    phoneEmpty: "Вкажіть номер телефону.",
    phoneInvalid: "Перевірте номер телефону, наприклад +380\u00a066\u00a0221\u00a073\u00a073.",
    emailEmpty: "Вкажіть e-mail — надішлемо на нього підтвердження заявки.",
    email: "Перевірте e-mail, наприклад olena@gmail.com.",
    participant: "Напишіть, хто планує їхати.",
    consent: "Потрібна ваша згода на обробку персональних даних.",
  },
};

type FieldName = "name" | "phone" | "email" | "participant" | "consent";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

/** Order in which focus goes to the first invalid field. */
const FIELD_ORDER: FieldName[] = ["name", "phone", "email", "participant", "consent"];

const ID = {
  name: "lead-name",
  phone: "lead-phone",
  email: "lead-email",
  participant: "lead-participant",
  consent: "lead-consent",
  website: "lead-website",
} as const;

const errorId = (field: FieldName) => `${ID[field]}-error`;

/** +380 66 221 73 73, 066 221 73 73, (066) 221-73-73: digits, spaces, brackets, dashes, leading +; 10–15 digits. */
function isValidPhone(value: string): boolean {
  if (!/^\+?[\d\s()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "").length;
  return digits >= 10 && digits <= 15;
}

const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

function validateField(field: FieldName, form: HTMLFormElement): string | undefined {
  const data = new FormData(form);
  const value = String(data.get(field) ?? "").trim();
  switch (field) {
    case "name":
      return value ? undefined : COPY.errors.name;
    case "phone":
      if (!value) return COPY.errors.phoneEmpty;
      return isValidPhone(value) ? undefined : COPY.errors.phoneInvalid;
    case "email":
      if (!value) return COPY.errors.emailEmpty;
      return isValidEmail(value) ? undefined : COPY.errors.email;
    case "participant":
      return value ? undefined : COPY.errors.participant;
    case "consent":
      return data.get("consent") ? undefined : COPY.errors.consent;
  }
}

/**
 * Sakura petals after a successful lead: 28 petals fall for about 5 s on a full-screen
 * canvas that removes itself. Skipped when the visitor prefers reduced motion.
 */
function launchPetals() {
  if (prefersReducedMotion()) return;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const petals = Array.from({ length: 28 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 160,
    size: 7 + Math.random() * 6,
    vy: 1.4 + Math.random() * 1.8,
    vx: -0.7 + Math.random() * 1.4,
    rot: Math.random() * Math.PI * 2,
    spin: -0.03 + Math.random() * 0.06,
    alpha: 0.88,
  }));
  const start = performance.now();
  const draw = (now: number) => {
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of petals) {
      p.y += p.vy;
      p.x += p.vx + Math.sin(p.y * 0.015) * 0.6;
      p.rot += p.spin;
      if (elapsed > 2800) p.alpha = Math.max(0, p.alpha - 0.015);
      if (p.alpha <= 0 || p.y > canvas.height + 30) continue;
      alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = "#F7C6D0";
      ctx.strokeStyle = "rgba(17,17,17,0.22)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size, -p.size * 0.5, p.size * 0.8, p.size, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size, -p.size, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    if (alive && elapsed < 5200) requestAnimationFrame(draw);
    else canvas.remove();
  };
  requestAnimationFrame(draw);
}

/**
 * After sending: the whole answer card under the header, and once more when the phone keyboard
 * has closed (from japan-summer, 22.12.2026). Instant, never a smooth scroll.
 */
function showCard(card: HTMLElement | null) {
  if (!card) return;
  card.focus({ preventScroll: true });
  const place = () => {
    const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const delta = card.getBoundingClientRect().top - header - 24;
    if (Math.abs(delta) > 4) window.scrollBy({ top: delta, behavior: "instant" });
  };
  place();
  setTimeout(place, 400);
}

/**
 * Lead form (#form) in the editorial style: square ink inputs, mono labels, red mono
 * errors; on success a «confirmation pass» card and a short burst of sakura petals.
 * Client validation with Ukrainian messages under each
 * field (aria-invalid + aria-describedby), focus on the first invalid field, honeypot
 * `website`, states idle → submitting → success | error. Sending goes through
 * submitLead() in src/lib/lead.ts.
 * Error: the form stays mounted but hidden (so its values survive) and the error block
 * takes its place; «Спробувати ще раз» shows the filled form again. The #form anchor sits
 * on the wrapper, so it works in every state.
 * Before hydration the inline guard (src/lib/prehydration.ts) holds a submit and replays
 * it after hydration; method="post" stays as a last resort (no personal data in the URL).
 */
export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  // Text fields mount on the first tap: in-app browsers autofill and scroll to ready ones.
  const tap = useTapForm();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  // Set synchronously on submit: two submits in the same frame (before React re-renders the
  // disabled button) must still send one request.
  const sendingRef = useRef(false);
  // A submit made before hydration was held by the inline guard; it is replayed here.
  useReplayWhenHydrated(formRef);

  function revalidate(field: FieldName) {
    if (!errors[field] || !formRef.current) return;
    const message = validateField(field, formRef.current);
    setErrors((prev) => ({ ...prev, [field]: message }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (sendingRef.current) return;
    tap.openAll();

    const next: Errors = {};
    for (const field of FIELD_ORDER) {
      const message = validateField(field, form);
      if (message) next[field] = message;
    }
    setErrors(next);
    const firstInvalid = FIELD_ORDER.find((field) => next[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${ID[firstInvalid]}`)?.focus();
      return;
    }

    const data = new FormData(form);
    // Honeypot filled: a bot. Pretend success, send nothing.
    if (String(data.get("website") ?? "").trim()) {
      setStatus("success");
      return;
    }

    const lead: LeadData = {
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      participant: String(data.get("participant") ?? "").trim(),
    };

    sendingRef.current = true;
    setStatus("submitting");
    const result = await submitLead(lead);
    sendingRef.current = false;
    setStatus(result.ok ? "success" : "error");
    if (result.ok) launchPetals();
    requestAnimationFrame(() => showCard((result.ok ? successRef : errorRef).current));
  }

  /** Success → an empty form for one more lead (e.g. a second child). */
  function another() {
    setErrors({});
    setStatus("idle");
    requestAnimationFrame(() =>
      formRef.current?.querySelector<HTMLElement>(`#${ID.name}`)?.focus(),
    );
  }

  function retry() {
    setStatus("idle");
    requestAnimationFrame(() => submitRef.current?.focus());
  }

  if (status === "success") {
    return (
      <div
        id="form"
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="ed-frame grid gap-4 p-6 text-center sm:p-9"
      >
        <Reg />
        <p className="m-0">
          <span className="inline-block border border-ink bg-sakura px-3 py-1 font-mono text-[11px] tracking-[0.14em] uppercase">
            Point Camp · Spring 2027
          </span>
        </p>
        <p className="m-0 text-2xl leading-tight font-extrabold sm:text-3xl">
          {COPY.success.title}
        </p>
        {TG_CONFIRM_READY && (
          <>
            <p className="m-0 text-sm text-muted sm:text-base">{COPY.success.telegramText}</p>
            <a
              className="ed-btn w-full"
              href={TG_CONFIRM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {COPY.success.telegram}
            </a>
          </>
        )}
        <p className="m-0 text-sm text-muted sm:text-base">{COPY.success.text}</p>
        <p className="m-0 border-t border-dashed border-ink/40 pt-4 font-mono text-[11px] tracking-widest text-muted uppercase">
          Tokyo · Fuji · Osaka · Kyoto · Nara
        </p>
        <button type="button" className="ed-btn ed-btn--ghost ed-btn--sm w-full" onClick={another}>
          {COPY.success.another}
        </button>
      </div>
    );
  }

  const fieldClass = (field: FieldName) => `ed-field${errors[field] ? " ed-field--error" : ""}`;
  const a11y = (field: FieldName) =>
    errors[field]
      ? { "aria-invalid": true as const, "aria-describedby": errorId(field) }
      : { "aria-invalid": false as const };
  const message = (field: FieldName) =>
    errors[field] ? (
      <span id={errorId(field)} className="ed-msg">
        {errors[field]}
      </span>
    ) : null;

  return (
    <div id="form">
      {status === "error" && (
        <div ref={errorRef} tabIndex={-1} role="alert" className="ed-frame grid gap-4 p-6 sm:p-9">
          <Reg />
          <h3 className="m-0 text-2xl leading-tight font-extrabold text-jpred">
            {COPY.sendError.title}
          </h3>
          <p className="m-0 text-sm text-muted sm:text-base">{COPY.sendError.text}</p>
          <a className="ed-btn w-full" href={PHONE.href}>
            <span>
              {COPY.sendError.call} <span className="whitespace-nowrap">{PHONE.text}</span>
            </span>
          </a>
          <a
            className="ed-btn ed-btn--ghost w-full"
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {COPY.sendError.telegram}
          </a>
          <button type="button" className="ed-btn ed-btn--ghost w-full" onClick={retry}>
            {COPY.sendError.retry}
          </button>
        </div>
      )}
      <form
        ref={formRef}
        method="post"
        noValidate
        onSubmit={onSubmit}
        hidden={status === "error"}
        className="ed-frame grid gap-5 p-6 sm:p-9"
      >
        <Reg />
        <p className="m-0 border-b border-gridline pb-4 text-[15px] font-semibold">
          {TRIP_DATES} · <span className="whitespace-nowrap">{PRICE_TEXT}</span>
        </p>
        <div className={fieldClass("name")}>
          <label htmlFor={ID.name}>Імʼя</label>
          <TapField
            tap={tap}
            id={ID.name}
            name="name"
            placeholder="Олена"
            autoComplete="name"
            required
            aria-required="true"
            onInput={() => revalidate("name")}
            {...a11y("name")}
          />
          {message("name")}
        </div>

        <div className={fieldClass("phone")}>
          <label htmlFor={ID.phone}>Телефон</label>
          <TapField
            tap={tap}
            id={ID.phone}
            name="phone"
            type="tel"
            placeholder="+380"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-required="true"
            onInput={() => revalidate("phone")}
            {...a11y("phone")}
          />
          {message("phone")}
        </div>

        <div className={fieldClass("email")}>
          <label htmlFor={ID.email}>E-mail</label>
          <TapField
            tap={tap}
            id={ID.email}
            name="email"
            type="email"
            placeholder="olena@gmail.com"
            inputMode="email"
            autoComplete="email"
            required
            aria-required="true"
            onInput={() => revalidate("email")}
            {...a11y("email")}
          />
          {message("email")}
        </div>

        <div className={fieldClass("participant")}>
          <label htmlFor={ID.participant}>Хто планує їхати</label>
          <TapField
            as="textarea"
            closedClass="min-h-[67px] !whitespace-normal !py-2.5"
            tap={tap}
            id={ID.participant}
            name="participant"
            rows={2}
            placeholder="Наприклад: двоє дорослих або мама і син, 12 років"
            autoComplete="off"
            required
            aria-required="true"
            onInput={() => revalidate("participant")}
            {...a11y("participant")}
            className="resize-none"
          />
          {message("participant")}
        </div>

        {/* Honeypot: invisible to people, left empty by them; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[10000px] size-px overflow-hidden">
          {tap.open && (
            <input id={ID.website} name="website" type="text" tabIndex={-1} autoComplete="off" />
          )}
        </div>

        <div className="grid gap-1.5">
          <label className="ed-check" htmlFor={ID.consent}>
            <input
              id={ID.consent}
              name="consent"
              type="checkbox"
              required
              onChange={() => revalidate("consent")}
              {...a11y("consent")}
            />{" "}
            <span>
              Погоджуюсь на{" "}
              <a
                href={PRIVACY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-inherit underline underline-offset-2"
              >
                обробку персональних даних
              </a>
            </span>
          </label>
          {errors.consent && (
            <span id={errorId("consent")} className="ed-msg">
              {errors.consent}
            </span>
          )}
        </div>

        <button
          ref={submitRef}
          className="ed-btn ed-pulse w-full"
          type="submit"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            COPY.submitting
          ) : (
            <>
              {COPY.submit} <Arrow />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
