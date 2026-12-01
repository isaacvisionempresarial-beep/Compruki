"use client";

import type { PhotoSlide } from "@/components/photo-carousel-types";

export function PhotoCarouselControlDots({
  slides,
  current,
  dense,
  moveTitle,
  onSelect,
}: {
  slides: PhotoSlide[];
  current: number;
  dense: boolean;
  moveTitle: string;
  onSelect: (index: number) => void;
}) {
  return (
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
  );
}
