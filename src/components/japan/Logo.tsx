import rawLogo from "@/assets/japan/logo-pointcamp.svg?raw";

/**
 * PointCamp wordmark from src/assets/japan/logo-pointcamp.svg, inlined so it takes the
 * text colour (ink in the header, white in the footer). The source file is purple
 * (#452B70) on a 576×251 artboard; here the purple becomes currentColor and the viewBox is
 * cropped to the letters (content box 36,80 503×92 plus the hat stroke, 6 units margin).
 * Replacing the SVG file updates the logo on the next build; check VIEWBOX if the artwork
 * changes.
 */
const VIEWBOX = "30 74 515 104";
const ASPECT = 515 / 104;

const markup = rawLogo
  .replace(
    /<svg[^>]*>/,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" width="100%" height="100%" aria-hidden="true" focusable="false">`,
  )
  .replace(/#452B70/gi, "currentColor");

type LogoProps = {
  /**
   * Colour and size classes. The size is the `--logo-h` variable (default 24px), e.g.
   * "text-ink [--logo-h:22px] sm:[--logo-h:24px]".
   */
  className?: string;
  /** Accessible name; omit when the surrounding link already has one. */
  label?: string;
};

/**
 * Both dimensions are explicit (height = --logo-h, width = height × aspect). Do not size
 * it with a height class + `aspect-ratio`: as a flex item in iOS Safari / Chrome the box
 * then takes the inline SVG's 300 px fallback as its minimum width (the wordmark still
 * draws at the right size, but the box pushes its neighbours off the screen).
 */
export function Logo({ className = "", label }: LogoProps) {
  return (
    <span
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={`block flex-none ${className}`}
      style={{
        height: "var(--logo-h, 24px)",
        width: `calc(var(--logo-h, 24px) * ${ASPECT.toFixed(4)})`,
      }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
