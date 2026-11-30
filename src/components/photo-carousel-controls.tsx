"use client";

import type { PhotoSlide } from "@/components/photo-carousel-types";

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
        <Chevron direction="left" small={dense} />
      </button>
      <button
        type="button"
        data-carousel-control="next"
        className={`absolute top-1/2 z-10 grid -translate-y-1/2 place-items-center rounded-full border-0 bg-card/90 text-ink shadow-md backdrop-blur-sm hover:bg-card ${dense ? "right-1.5 h-7 w-7" : compact ? "right-3 h-8 w-8" : "right-3 h-10 w-10"}`}
        aria-label="Foto siguiente"
        title={moveTitle}
        onClick={() => onGo(1)}
      >
        <Chevron direction="right" small={dense} />
      </button>
      <div className={`absolute left-0 z-10 flex w-full justify-center ${dense ? "bottom-1.5 gap-1" : "bottom-3 gap-1.5"}`}>
        {slides.map((item, itemIndex) => (
          <button
            key={item.key}
            type="button"
            data-carousel-control="dot"
            aria-label={`Ver foto ${itemIndex + 1}`}
            title={moveTitle}
            aria-current={itemIndex === current ? "true" : undefined}
            className={`h-1.5 rounded-full border-0 shadow-[0_0_0_1px_rgba(34,38,56,0.35)] ${itemIndex === current ? "w-4 bg-card" : "w-1.5 bg-card/70"}`}
            onClick={() => onSelect(itemIndex)}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Foto {current + 1} de {count}. {moveTitle}
      </p>
    </>
  );
}

function Chevron({ direction, small = false }: { direction: "left" | "right"; small?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={small ? "h-4 w-4" : "h-5 w-5"} fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {direction === "left" ? <path d="M14.5 6.5 8.5 12l6 5.5" /> : <path d="M9.5 6.5 15.5 12l-6 5.5" />}
    </svg>
  );
}
