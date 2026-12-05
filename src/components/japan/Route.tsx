import { useEffect, useRef, useState } from "react";
import { ROUTE_LEGS, ROUTE_STOPS, type RouteStop } from "@/lib/program";
import { responsive } from "@/lib/responsive";
import { Eyebrow, H2, PHOTO_PLACEHOLDER, Reg, Section } from "./ui";

/** Schematic map of the route (decorative: the same stops are in the text). */
function MiniMap({ active }: { active: number }) {
  const line = [...ROUTE_STOPS, ROUTE_STOPS[0]].map((s) => `${s.node.x},${s.node.y}`).join(" L");
  return (
    <svg
      viewBox="0 0 320 180"
      aria-hidden="true"
      className="h-auto w-full border border-ink bg-paper"
    >
      <path
        d="M40,150 Q95,142 135,125 T210,95 T285,42"
        fill="none"
        stroke="#D8D4CA"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path d={`M${line}`} fill="none" stroke="#111111" strokeWidth="1.5" strokeDasharray="4 3" />
      {ROUTE_STOPS.map((stop, i) => (
        <g key={stop.id}>
          <circle
            cx={stop.node.x}
            cy={stop.node.y}
            r={i === active ? 7 : 4}
            fill={i === active ? "#F7C6D0" : "#F8F6F1"}
            stroke="#111111"
            strokeWidth="1.5"
          />
          <text
            x={stop.node.x}
            y={stop.node.y + stop.node.labelDy}
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            fontWeight={i === active ? 700 : 400}
            fill="#111111"
          >
            {stop.en.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * Route (#route): heading, route chip and the stops as large hairline rows. A row opens an
 * accordion (one at a time) with the days, a short text and the mini map. On fine
 * pointers the other rows dim, a «ДИВИТИСЬ» cursor pill follows the pointer with inertia
 * and a tilted preview photo floats beside it.
 */
export function Route() {
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (hovered === null) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let frame = 0;
    let cx = pointer.current.x;
    let cy = pointer.current.y;
    let px = cx + 165;
    let py = cy - 20;
    const loop = () => {
      const { x, y } = pointer.current;
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      px += (x + 165 - px) * 0.11;
      py += (y - 20 - py) * 0.11;
      if (cursorRef.current) {
        cursorRef.current.style.left = `${cx}px`;
        cursorRef.current.style.top = `${cy}px`;
      }
      if (previewRef.current) {
        previewRef.current.style.left = `${Math.min(window.innerWidth - 150, Math.max(150, px))}px`;
        previewRef.current.style.top = `${Math.min(window.innerHeight - 130, Math.max(130, py))}px`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [hovered]);

  const previewStop: RouteStop | null = hovered === null ? null : ROUTE_STOPS[hovered];

  return (
    <Section id="route" jp="旅程">
      <div className="flex flex-col justify-between gap-4 border-b border-ink pb-8 md:flex-row md:items-end lg:mr-8">
        <div>
          <Eyebrow jp="旅程">Маршрут</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>Наш маршрут Японією</h2>
          <ul className="mt-4 mb-0 flex list-none flex-col gap-1 p-0 font-mono text-[11px] tracking-wider text-muted uppercase sm:text-xs">
            {ROUTE_LEGS.map((leg) => (
              <li key={leg.from}>
                {leg.from} → {leg.to}: {leg.how}
              </li>
            ))}
          </ul>
        </div>
        <p className="m-0 self-start border border-ink bg-paper px-3.5 py-2 font-mono text-[11px] tracking-wider uppercase sm:text-xs md:self-auto">
          {[...ROUTE_STOPS, ROUTE_STOPS[0]].map((s) => s.name).join(" → ")}
        </p>
      </div>

      <div
        className="ed-route-list divide-y divide-ink lg:mr-8"
        onMouseMove={(event) => {
          pointer.current = { x: event.clientX, y: event.clientY };
        }}
        onMouseLeave={() => setHovered(null)}
      >
        {ROUTE_STOPS.map((stop, i) => {
          const isOpen = open === i;
          return (
            <article
              key={stop.id}
              className="ed-route-row"
              data-open={isOpen ? "" : undefined}
              onMouseEnter={(event) => {
                pointer.current = { x: event.clientX, y: event.clientY };
                setHovered(i);
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`route-${stop.id}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer flex-col justify-between gap-3 border-0 bg-transparent px-0 py-7 text-left text-ink sm:py-9 md:flex-row md:items-center"
              >
                <span className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-sm text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="ed-city text-3xl leading-none font-extrabold tracking-tight uppercase sm:text-5xl">
                    {stop.name}
                  </span>
                </span>
                <span className="flex items-center justify-between gap-5 pl-8 md:justify-end md:pl-0">
                  <span className="font-mono text-[11px] tracking-wider text-muted uppercase sm:text-xs">
                    {stop.tags}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ed-plus flex size-8 flex-none items-center justify-center rounded-full border border-ink font-mono text-lg"
                  >
                    +
                  </span>
                </span>
              </button>
              <div id={`route-${stop.id}`} className="ed-acc" data-open={isOpen ? "" : undefined}>
                <div>
                  <div className="grid grid-cols-1 items-center gap-6 pb-8 sm:pl-11 md:grid-cols-12">
                    <div className="space-y-3 md:col-span-7">
                      <span className="ed-chip">{stop.days}</span>
                      <p className="m-0 text-sm leading-relaxed text-muted sm:text-base">
                        {stop.text}
                      </p>
                    </div>
                    <div className="md:col-span-5">
                      <MiniMap active={i} />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pointer followers (fine pointers only; hidden by CSS on touch and reduced motion). */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="ed-cursor"
        data-on={previewStop ? "" : undefined}
      >
        ДИВИТИСЬ
      </div>
      <div
        ref={previewRef}
        aria-hidden="true"
        className="ed-preview"
        data-on={previewStop ? "" : undefined}
      >
        <Reg />
        <div className="ed-photo aspect-[4/3] w-full border border-ink/20">
          {previewStop?.photo ? (
            <img src={responsive(previewStop.photo, 480).src} alt="" />
          ) : (
            <span className="ed-photo__empty">{PHOTO_PLACEHOLDER}</span>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
          <span>{previewStop?.en ?? ""} · Japan</span>
          <span className="bg-sakura px-1.5 py-0.5">{previewStop?.days ?? ""}</span>
        </div>
      </div>
    </Section>
  );
}
