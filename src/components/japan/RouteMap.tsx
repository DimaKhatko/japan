import { ROUTE_STOPS } from "@/lib/program";
import { ROUTE_MAP as M } from "@/lib/route-map";

type Point = readonly [number, number] | readonly number[];

/** Label offsets, so that names stay off the lines. */
const LABELS: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  tokyo: { dx: 10, dy: -16, anchor: "middle" },
  fuji: { dx: -8, dy: -7, anchor: "end" },
  osaka: { dx: -30, dy: 24, anchor: "start" },
  nara: { dx: 12, dy: 14, anchor: "start" },
  kyoto: { dx: 0, dy: -24, anchor: "middle" },
};

/** Dashed day-trip line, bowed to one side so that it stays off the train line. */
function bow(a: Point, b: Point, k: number) {
  const cx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * k;
  const cy = (a[1] + b[1]) / 2 + (b[0] - a[0]) * k;
  return `M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`;
}

/**
 * Route map with the real coastline (geometry: src/lib/route-map.ts). Solid line = Shinkansen,
 * dashed = day trips, filled dots = bases. The place of the active route row is marked with a
 * sakura dot (`active` = index in ROUTE_STOPS).
 */
export function RouteMap({ active }: { active: number | null }) {
  return (
    <figure className="ed-frame m-0">
      <svg
        viewBox={`0 0 ${M.w} ${M.h}`}
        role="img"
        aria-label="Карта: Токіо, поїздка на день до Фудзі, сінкансен до Осаки, поїздки на день до Нари й Кіото, повернення в Токіо"
        className="block h-auto w-full"
      >
        <path d={M.land} className="ed-map-land" />
        <path d={M.train} className="ed-map-train" />
        <g className="ed-map-trip">
          <path d={bow(M.tokyo, M.fuji, -0.25)} />
          <path d={bow(M.osaka, M.kyoto, 0.55)} />
          <path d={bow(M.osaka, M.nara, 0.55)} />
        </g>
        {ROUTE_STOPS.map((stop, i) => {
          const [x, y] = M[stop.id];
          const label = LABELS[stop.id];
          return (
            <g key={stop.id} data-active={i === active ? "" : undefined} className="ed-map-stop">
              <circle className="ed-map-halo" cx={x} cy={y} r={9} />
              <circle
                className={stop.base ? "ed-map-base" : "ed-map-day"}
                cx={x}
                cy={y}
                r={stop.base ? 5 : 3.8}
              />
              <text x={x + label.dx} y={y + label.dy} textAnchor={label.anchor}>
                {stop.name}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="flex flex-wrap gap-x-6 gap-y-1 border-t border-ink px-4 py-3 text-[13px] text-muted">
        <span className="flex items-center gap-2">
          <i aria-hidden="true" className="block h-[3px] w-6 bg-ink" />
          сінкансен
        </span>
        <span className="flex items-center gap-2">
          <i aria-hidden="true" className="block w-6 border-t-2 border-dashed border-ink" />
          поїздка на день
        </span>
        <span className="flex items-center gap-2">
          <i aria-hidden="true" className="block size-2.5 rounded-full bg-ink" />
          тут ночуємо
        </span>
      </figcaption>
    </figure>
  );
}
