"use client";

import type { PhotoSlide } from "@/components/photo-carousel-types";
import { PhotoCarouselChevron } from "@/components/photo-carousel-controls-chevron";
import { PhotoCarouselControlDots } from "@/components/photo-carousel-controls-dots";

export function PhotoCarouselControls({
  slides,
  current,
  count,
  dense,
  compact,
  moveTitle,
  onGo,
  onSelect,
}: {
  slides: PhotoSlide[];
  current: number;
  count: number;
  dense: boolean;
  compact: boolean;
  moveTitle: string;
  onGo: (delta: number) => void;
  onSelect: (index: number) => void;
}) {
  return (
    <>
      <p className={`pointer-events-none absolute z-10 rounded-[8px] bg-card/90 font-bold text-ink tabular-nums shadow-sm ${dense ? "top-1.5 right-1.5 px-1.5 py-0.5 text-[10px]" : "top-3 right-3 px-2.5 py-1 text-[11px]"}`}>
        {current + 1} / {count}
      </p>
      <button
        type="button"
        data-carousel-control="prev"
        className={`absolute top-1/2 z-10 grid -translate-y-1/2 place-items-center rounded-full border-0 bg-card/90 text-ink shadow-md backdrop-blur-sm hover:bg-card ${dense ? "left-1.5 h-7 w-7" : compact ? "left-3 h-8 w-8" : "left-3 h-10 w-10"}`}
        aria-label="Foto anterior"
        title={moveTitle}
        onClick={() => onGo(-1)}
      >
        <PhotoCarouselChevron direction="left" small={dense} />
      </button>
      <button
        type="button"
        data-carousel-control="next"
        className={`absolute top-1/2 z-10 grid -translate-y-1/2 place-items-center rounded-full border-0 bg-card/90 text-ink shadow-md backdrop-blur-sm hover:bg-card ${dense ? "right-1.5 h-7 w-7" : compact ? "right-3 h-8 w-8" : "right-3 h-10 w-10"}`}
        aria-label="Foto siguiente"
        title={moveTitle}
        onClick={() => onGo(1)}
      >
        <PhotoCarouselChevron direction="right" small={dense} />
      </button>
      <PhotoCarouselControlDots slides={slides} current={current} dense={dense} moveTitle={moveTitle} onSelect={onSelect} />
      <p className="sr-only" aria-live="polite">
        Foto {current + 1} de {count}. {moveTitle}
      </p>
    </>
  );
}
