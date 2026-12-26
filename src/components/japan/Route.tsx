import { useEffect, useRef, useState } from "react";
import { ROUTE_LEGS, ROUTE_STOPS, type RouteStop } from "@/lib/program";
import { TRIP_ROUTE } from "@/lib/trip";
import { responsive } from "@/lib/responsive";
import { Eyebrow, H2, Photo, Reg, Section, prefersReducedMotion } from "./ui";

/** Schematic map of the route (decorative: the same stops are in the text). */
function MiniMap({ active }: { active: number }) {
  const at = (id: string) => ROUTE_STOPS.find((s) => s.id === id)!.node;
  const [tokyo, fuji, osaka, nara, kyoto] = ["tokyo", "fuji", "osaka", "nara", "kyoto"].map(at);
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
      <path
        d={`M${tokyo.x},${tokyo.y} Q190,132 ${osaka.x},${osaka.y}`}
        fill="none"
        stroke="#111111"
        strokeWidth="1.5"
      />
      {[
        [tokyo, fuji],
        [osaka, nara],
        [osaka, kyoto],
      ].map(([a, b]) => (
        <path
          key={`${b.x}`}
          d={`M${a.x},${a.y} L${b.x},${b.y}`}
          fill="none"
          stroke="#111111"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
      ))}
      {ROUTE_STOPS.map((stop, i) => (
        <g key={stop.id}>
          <circle
            cx={stop.node.x}
            cy={stop.node.y}
            r={i === active ? 7 : stop.base ? 5 : 3.5}
            fill={i === active ? "#F7C6D0" : stop.base ? "#111111" : "#F8F6F1"}
            stroke="#111111"
            strokeWidth="1.5"
          />
          <text
            x={stop.node.x + stop.node.labelDx}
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
 * Route (#route): heading, how we travel, and the five places as large hairline rows on a
 * sakura thread. A row opens an accordion (one at a time) with the dates, a short text, the
 * photo (phones) and the mini map (md+).
 * - Thread: a line at the left edge that draws itself with the scroll; bases are filled
 *   squares, day trips are hollow. Prerendered fully drawn.
 * - Fine pointers: the other rows dim, a «ДИВИТИСЬ» cursor pill follows the pointer with
 *   inertia and a tilted preview photo floats beside it.
 * - Touch: the row nearest to the middle of the screen gets the same highlight and the
 *   others dim («live focus»), so the effect does not need a hover.
 */
export function Route() {
  const [open, setOpen] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const list = listRef.current;
    if (!list || prefersReducedMotion()) return;
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const box = list.getBoundingClientRect();
      const share = Math.min(1, Math.max(0, (vh * 0.62 - box.top) / box.height));
      if (threadRef.current) threadRef.current.style.transform = `scaleY(${share})`;
      if (!touch) return;
      const middle = vh * 0.5;
      const inside = box.top < middle && box.bottom > middle;
      const index = inside
        ? Array.from(list.querySelectorAll("[data-route-row]")).findIndex(
            (row) => row.getBoundingClientRect().bottom > middle,
          )
        : -1;
      setFocus(index < 0 ? null : index);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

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

  // No cursor pill or floating photo over an open row: they would cover its text and map.
  const previewStop: RouteStop | null =
    hovered === null || hovered === open ? null : ROUTE_STOPS[hovered];

  return (
    <Section id="route" jp="旅程">
      <div className="flex flex-col justify-between gap-4 border-b border-ink pb-8 md:flex-row md:items-end lg:mr-8">
        <div>
          <Eyebrow jp="旅程">Маршрут</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>Дві бази, пʼять місць</h2>
          <ul className="mt-4 mb-0 flex list-none flex-col gap-1 p-0 font-mono text-xs tracking-wide text-muted uppercase">
            {ROUTE_LEGS.map((leg) => (
              <li key={leg.route}>
                {leg.route}: {leg.how}
              </li>
            ))}
          </ul>
        </div>
        <p className="m-0 self-start border border-ink bg-paper px-3.5 py-2 font-mono text-[11px] tracking-wider uppercase sm:text-xs md:self-auto">
          {TRIP_ROUTE}
        </p>
      </div>

      <div
        ref={listRef}
        className="ed-route-list relative divide-y divide-ink pl-6 sm:pl-8 lg:mr-8"
        data-live={focus !== null && open === null ? "" : undefined}
        onMouseMove={(event) => {
          pointer.current = { x: event.clientX, y: event.clientY };
        }}
        onMouseLeave={() => setHovered(null)}
      >
        <span
          ref={threadRef}
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[5px] w-[3px] origin-top border-0 bg-sakura"
        />
        {ROUTE_STOPS.map((stop, i) => {
          const isOpen = open === i;
          return (
            <article
              key={stop.id}
              className="ed-route-row relative"
              data-route-row=""
              data-focus={focus === i ? "" : undefined}
              data-open={isOpen ? "" : undefined}
              onMouseEnter={(event) => {
                pointer.current = { x: event.clientX, y: event.clientY };
                setHovered(i);
              }}
            >
              <span
                aria-hidden="true"
                className={`absolute top-10 -left-6 size-[13px] border border-ink sm:top-12 sm:-left-8 ${stop.base ? "bg-ink" : "bg-paper"}`}
              />
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`route-${stop.id}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer flex-col justify-between gap-3 border-0 bg-transparent px-0 py-7 text-left text-ink sm:py-9 md:flex-row md:items-center"
              >
                <span className="flex items-baseline">
                  <span className="ed-city text-3xl leading-none font-extrabold tracking-tight uppercase sm:text-5xl">
                    {stop.name}
                  </span>
                </span>
                <span className="flex items-center justify-between gap-5 md:justify-end">
                  <span className="font-mono text-xs tracking-wide text-muted uppercase">
                    {stop.role}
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
                  <div className="grid grid-cols-1 items-start gap-6 pb-8 md:grid-cols-12">
                    <div className="space-y-3 md:col-span-7">
                      <span className="ed-chip">{stop.days}</span>
                      <p className="m-0 text-sm leading-relaxed text-muted sm:text-base">
                        {stop.text}
                      </p>
                    </div>
                    <div className="md:col-span-5">
                      <div className="border border-ink bg-paper p-1.5 md:hidden">
                        <Photo
                          name={stop.photo}
                          alt={stop.alt}
                          sizes="calc(100vw - 80px)"
                          className="aspect-[16/10]"
                        />
                      </div>
                      <div className="hidden md:block">
                        <MiniMap active={i} />
                      </div>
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
          {previewStop && <img src={responsive(previewStop.photo, 480).src} alt="" />}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[11px] tracking-wide uppercase">
          <span>{previewStop?.en ?? ""} · Japan</span>
          <span className="bg-sakura px-1.5 py-0.5">{previewStop?.days ?? ""}</span>
        </div>
      </div>
    </Section>
  );
}
