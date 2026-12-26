import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useReplayWhenHydrated } from "@/lib/prehydration";
import { Photo } from "./ui";

type VideoReviewProps = {
  /** Goes to GA4 as `video` of the `video_play` event. */
  id: string;
  src: string;
  poster: string;
  posterAlt: string;
  name: string;
  trip: string;
  length: string;
};

/**
 * A participant's video review (logic of japan-summer, 23.12.2026). The page ships only the
 * cover: the <video> is mounted by the first tap and starts in the same tap (`flushSync`,
 * needed for sound on iOS). No native controls: they would cover the burned-in subtitles. A
 * tap pauses and resumes, the bar on top shows the progress, the cover comes back at the end.
 * Event { event: "video_play", video } once per page view, never on ?test=1 / ?qa=1.
 */
export function VideoReview({ id, src, poster, posterAlt, name, trip, length }: VideoReviewProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const tracked = useRef(false);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  useReplayWhenHydrated(buttonRef);

  const play = () => {
    videoRef.current?.play().catch(() => setPaused(true));
  };

  const track = () => {
    if (tracked.current) return;
    tracked.current = true;
    const query = new URLSearchParams(window.location.search);
    if (query.get("test") === "1" || query.get("qa") === "1") return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "video_play", video: id });
  };

  const onClick = () => {
    const video = videoRef.current;
    if (!video) {
      flushSync(() => {
        setPaused(false);
        setOpen(true);
      });
      play();
    } else if (video.paused) play();
    else video.pause();
  };

  const close = () => {
    setOpen(false);
    if (barRef.current) barRef.current.style.transform = "";
  };

  return (
    <figure className="relative m-0 aspect-[9/16] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[400px] border border-ink bg-ink">
      <Photo name={poster} alt={posterAlt} sizes="270px" className="absolute inset-0 h-full" />
      {open && (
        <video
          ref={videoRef}
          src={src}
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
          onPlay={() => setPaused(false)}
          onPlaying={track}
          onPause={() => setPaused(true)}
          onEnded={close}
          onError={close}
          onTimeUpdate={(event) => {
            const video = event.currentTarget;
            if (barRef.current && video.duration)
              barRef.current.style.transform = `scaleX(${video.currentTime / video.duration})`;
          }}
        />
      )}
      <span aria-hidden="true" className="absolute top-0 right-0 left-0 h-[3px] bg-paper/40">
        <span ref={barRef} className="block h-full origin-left scale-x-0 bg-sakura" />
      </span>
      {!open && (
        <figcaption className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
          <span className="border border-ink bg-paper px-2.5 py-1.5 text-sm leading-tight font-semibold">
            {name}
            <span className="block text-[13px] font-normal text-muted">{trip}</span>
          </span>
          <span className="bg-ink px-2 py-1 font-mono text-[11px] text-paper">{length}</span>
        </figcaption>
      )}
      <button
        ref={buttonRef}
        type="button"
        data-replay=""
        className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-ink"
        aria-label={open && !paused ? "Поставити відео на паузу" : `Дивитися відео-відгук: ${name}`}
        onClick={onClick}
      >
        {(!open || paused) && (
          <span
            aria-hidden="true"
            className="flex size-16 items-center justify-center rounded-full border border-ink bg-sakura"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
          </span>
        )}
      </button>
    </figure>
  );
}
