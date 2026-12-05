import { useRef } from "react";
import { Eyebrow, H2, LEAD, Marginalia, Photo, prefersReducedMotion } from "./ui";

/* ---------- Copy and data (edit here): PointCamp's own photos from the 2026 Japan trips */

const FRAMES: { photo: string; title: string; alt: string }[] = [
  {
    photo: "photo-moment-01",
    title: "Токіо з висоти",
    alt: "Учасниці PointCamp на оглядовому майданчику над Токіо",
  },
  {
    photo: "photo-moment-02",
    title: "Олені в Нарі",
    alt: "Учасники PointCamp фотографують оленя на вулиці в Нарі",
  },
  { photo: "photo-moment-03", title: "Суші на обід", alt: "Учасниці PointCamp за обідом із суші" },
  {
    photo: "photo-moment-04",
    title: "teamLab",
    alt: "Група PointCamp робить селфі в дзеркальній стелі teamLab",
  },
  {
    photo: "photo-moment-05",
    title: "Після обіду",
    alt: "Група PointCamp біля ресторану в Японії",
  },
  {
    photo: "photo-moment-06",
    title: "Данго біля храму",
    alt: "Японський десерт данго на тлі храму",
  },
  {
    photo: "photo-moment-07",
    title: "Храм",
    alt: "Учасниці PointCamp біля воріт японського храму",
  },
  { photo: "photo-moment-08", title: "Токіо", alt: "Група PointCamp стрибає на площі в Токіо" },
];

/**
 * Moments (#moments): editorial filmstrip. A horizontal scroll-snap row of framed 4:5
 * photos with «FRAME 01» captions; round arrow buttons scroll it by one frame.
 */
export function Moments() {
  const stripRef = useRef<HTMLDivElement>(null);
  const scrollBy = (direction: 1 | -1) =>
    stripRef.current?.scrollBy({
      left: direction * 320,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });

  return (
    <section id="moments" className="relative border-b border-ink py-20 lg:py-28">
      <Marginalia>写真</Marginalia>

      <div className="flex flex-col justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-10 lg:pr-[72px]">
        <div>
          <Eyebrow jp="写真">Моменти</Eyebrow>
          <h2 className={`mt-3 ${H2}`}>Як це було насправді</h2>
          <p className={`mt-3 ${LEAD}`}>Кадри з наших поїздок до Японії у 2026 році.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Попередні кадри"
            className="ed-round"
            onClick={() => scrollBy(-1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Наступні кадри"
            className="ed-round"
            onClick={() => scrollBy(1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref={stripRef}
        role="region"
        aria-label="Фото з поїздок, гортайте вбік"
        tabIndex={0}
        className="ed-noscroll mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:px-8 lg:scroll-px-10 lg:px-10"
      >
        {FRAMES.map((frame, i) => (
          <figure
            key={frame.photo}
            className="m-0 w-[260px] flex-none snap-start border border-ink bg-paper p-2.5 sm:w-[300px]"
          >
            <Photo name={frame.photo} alt={frame.alt} sizes="300px" className="aspect-[4/5]" />
            <figcaption className="mt-2.5 flex items-center justify-between gap-3 font-mono text-[10px] tracking-widest uppercase">
              <span className="text-muted">Frame {String(i + 1).padStart(2, "0")}</span>
              <span className="font-semibold">{frame.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
