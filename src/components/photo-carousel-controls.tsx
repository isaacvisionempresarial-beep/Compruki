"use client";

import { PhotoCarouselArrow } from "@/components/photo-carousel-controls-arrow";
import { PhotoCarouselControlDots } from "@/components/photo-carousel-controls-dots";
import type { PhotoCarouselControlsProps } from "@/components/photo-carousel-controls-props";

export function PhotoCarouselControls({ slides, current, count, dense, compact, moveTitle, onGo, onSelect }: PhotoCarouselControlsProps) {
  return (
    <>
      <p className={`pointer-events-none absolute z-10 rounded-[8px] bg-card/90 font-bold text-ink tabular-nums shadow-sm ${dense ? "top-1.5 right-1.5 px-1.5 py-0.5 text-[10px]" : "top-3 right-3 px-2.5 py-1 text-[11px]"}`}>
        {current + 1} / {count}
      </p>
      <PhotoCarouselArrow direction="left" dense={dense} compact={compact} moveTitle={moveTitle} onGo={onGo} />
      <PhotoCarouselArrow direction="right" dense={dense} compact={compact} moveTitle={moveTitle} onGo={onGo} />
      <PhotoCarouselControlDots slides={slides} current={current} dense={dense} moveTitle={moveTitle} onSelect={onSelect} />
      <p className="sr-only" aria-live="polite">Foto {current + 1} de {count}. {moveTitle}</p>
    </>
  );
}
