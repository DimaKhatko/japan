import { useEffect, useRef, type ReactNode } from "react";
import { responsive } from "@/lib/responsive";

/** Placeholder shown where a photo has not been supplied yet. */
export const PHOTO_PLACEHOLDER = "[ФОТО]";

/** Four 6 px registration squares; the parent must be `ed-frame` (or `relative`). */
export function Reg({ corners = "tl tr bl br" }: { corners?: string }) {
  return (
    <>
      {corners.split(" ").map((corner) => (
        <span key={corner} aria-hidden="true" className={`ed-sq ed-sq--${corner}`} />
      ))}
    </>
  );
}

/** «漢字 · Назва» above a section heading. */
export function Eyebrow({ jp, children }: { jp: string; children: ReactNode }) {
  return (
    <p className="ed-eyebrow">
      <span lang="ja">{jp}</span> · {children}
    </p>
  );
}

/** Vertical kanji at the right edge of a section (decorative, lg+). */
export function Marginalia({ children }: { children: string }) {
  return (
    <span lang="ja" aria-hidden="true" className="ed-jp">
      {children}
    </span>
  );
}

/** True when the visitor asked for reduced motion (client only). */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Sakura highlighter under a word. Prerendered drawn (no JS needed to see it). After
 * hydration, a mark that is still below the fold is armed (hidden) and sweeps in once
 * when 35% of it is in view.
 */
export function Mark({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.setAttribute("data-armed", "");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.removeAttribute("data-armed");
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <span ref={ref} className={`ed-mark ${className}`}>
      {children}
    </span>
  );
}

type PhotoProps = {
  /** Base name of a photo in src/assets/japan (e.g. "photo-kyoto-yasaka"), or null for the placeholder. */
  name: string | null;
  /** Another crop for phones (below md): vertical in the photo strips, wide in the hero. */
  tall?: string;
  /** `sizes` of the phone crop. */
  phoneSizes?: string;
  /** Where `tall` is used, when the slot changes its shape at another width than md. */
  tallMedia?: string;
  /** Large kanji on the sakura gradient where there is no photo of the place yet. */
  kanji?: string;
  alt: string;
  /** `sizes` attribute: the rendered width of the photo. */
  sizes: string;
  /** Classes of the slot (aspect ratio, borders). */
  className?: string;
  /** Classes of the <img> itself (hover zoom etc.). */
  imgClassName?: string;
  /** Hero photo only: loaded eagerly with high priority. */
  priority?: boolean;
};

/**
 * Photo slot. Width, height, src and srcSet come from the generated variants
 * (scripts/images.mjs), never typed by hand. Without a photo it shows «[ФОТО]».
 */
export function Photo({
  name,
  tall,
  phoneSizes = "270px",
  tallMedia = "(max-width: 767px)",
  kanji,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  priority,
}: PhotoProps) {
  if (!name && kanji) {
    return (
      <div role="img" aria-label={alt} className={`ed-photo ${className}`}>
        <span lang="ja" aria-hidden="true" className="ed-photo__kanji">
          {kanji}
        </span>
      </div>
    );
  }
  if (!name) {
    return (
      <div role="img" aria-label={`${alt} (фото буде додано)`} className={`ed-photo ${className}`}>
        <span className="ed-photo__empty">{PHOTO_PLACEHOLDER}</span>
      </div>
    );
  }
  const photo = responsive(name);
  const phone = tall ? responsive(tall) : null;
  const img = (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      alt={alt}
      width={photo.width}
      height={photo.height}
      className={imgClassName}
      {...(priority
        ? { fetchPriority: "high" as const }
        : { loading: "lazy" as const, decoding: "async" as const })}
    />
  );
  return (
    <div className={`ed-photo ${className}`}>
      {phone ? (
        <picture>
          <source
            media={tallMedia}
            srcSet={phone.srcSet}
            sizes={phoneSizes}
            width={phone.width}
            height={phone.height}
          />
          {img}
        </picture>
      ) : (
        img
      )}
    </div>
  );
}

/** Arrow of the request buttons: slides on hover (mouse only, see .ed-btn in styles.css). */
export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Shared section shell: padding, bottom rule, marginalia. */
export function Section({
  id,
  jp,
  children,
  className = "",
}: {
  id?: string;
  jp: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-section={id}
      className={`relative border-b border-ink px-5 py-20 sm:px-8 lg:px-10 lg:py-28 ${className}`}
    >
      <Marginalia>{jp}</Marginalia>
      {children}
    </section>
  );
}

/** Section heading (h2) in the display style. */
export const H2 =
  "m-0 text-[30px] leading-[1.02] font-extrabold tracking-[-0.02em] text-balance sm:text-5xl";

/** Lead paragraph under a heading. */
export const LEAD = "m-0 text-base leading-relaxed text-balance text-muted sm:text-lg";
