"use client";

import { PhotoCarouselChevron } from "@/components/photo-carousel-controls-chevron";

type Props = { direction: "left" | "right"; dense: boolean; compact: boolean; moveTitle: string; onGo: (delta: number) => void };

export function PhotoCarouselArrow({ direction, dense, compact, moveTitle, onGo }: Props) {
  const left = direction === "left";
  const place = left
    ? dense ? "left-1.5 h-7 w-7" : compact ? "left-3 h-8 w-8" : "left-3 h-10 w-10"
    : dense ? "right-1.5 h-7 w-7" : compact ? "right-3 h-8 w-8" : "right-3 h-10 w-10";
  return (
    <button
      type="button" data-carousel-control={left ? "prev" : "next"}
      className={`absolute top-1/2 z-10 grid -translate-y-1/2 place-items-center rounded-full border-0 bg-card/90 text-ink shadow-md backdrop-blur-sm hover:bg-card ${place}`}
      aria-label={left ? "Foto anterior" : "Foto siguiente"} title={moveTitle} onClick={() => onGo(left ? -1 : 1)}
    >
      <PhotoCarouselChevron direction={direction} small={dense} />
    </button>
  );
}
