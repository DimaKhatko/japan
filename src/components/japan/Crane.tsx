/** Facets of the paper crane, back to front: points and one of the design system's colours. */
const FACETS: { d: string; fill: string }[] = [
  // Tail
  { d: "M132 104 226 40 150 130Z", fill: "var(--sakura)" },
  { d: "M132 104 226 40 140 112Z", fill: "var(--paper)" },
  // Back wing
  { d: "M122 100 176 10 150 112Z", fill: "var(--gridline)" },
  { d: "M122 100 176 10 134 104Z", fill: "var(--paper)" },
  // Neck and head
  { d: "M106 104 40 38 92 130Z", fill: "var(--paper)" },
  { d: "M106 104 40 38 100 113Z", fill: "var(--sakura)" },
  { d: "M40 38 12 60 49 52Z", fill: "var(--ink)" },
  // Body
  { d: "M92 130 120 130 120 156Z", fill: "var(--paper)" },
  { d: "M120 130 150 130 120 156Z", fill: "var(--gridline)" },
  // Front wing
  { d: "M92 130 82 6 120 130Z", fill: "var(--paper)" },
  { d: "M120 130 82 6 150 130Z", fill: "var(--sakura)" },
];

/** Origami crane (orizuru), the Japanese sign of good luck. Own drawing, decorative. */
export function Crane({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="8 2 222 158"
      aria-hidden="true"
      className={className}
      stroke="var(--ink)"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      {FACETS.map((facet) => (
        <path key={facet.d} d={facet.d} fill={facet.fill} />
      ))}
    </svg>
  );
}
