"use client";

import { useState, type ReactNode } from "react";
import { PhotoCarouselControls } from "@/components/photo-carousel-controls";
import { PhotoCarouselBroken, PhotoCarouselImage } from "@/components/photo-carousel-slide";
import { usePhotoCarouselNav } from "@/components/photo-carousel-use-nav";
import type { PhotoSlide } from "@/components/photo-carousel-types";

export type { PhotoSlide } from "@/components/photo-carousel-types";

export function PhotoCarousel({
  slides,
  label,
  frameClassName,
  singleClassName = "max-h-[70vh] w-full object-contain",
  roundedClassName = "rounded-[14px]",
  index,
  onIndexChange,
  onOpen,
  openLabel = "Ampliar foto",
  openTitle = "Ampliarla no cambia el precio publicado ni crea un pedido.",
  photoTitle = "Verla no cambia el precio publicado ni crea un pedido.",
  moveTitle = "Pasarla no cambia el precio publicado ni crea un pedido.",
  brokenNote = "El precio publicado no cambia.",
  corner,
  priority = false,
  compact = false,
  dense = false,
}: {
  slides: PhotoSlide[];
  label: string;
  frameClassName: string;
  singleClassName?: string;
  roundedClassName?: string;
  index?: number;
  onIndexChange?: (index: number) => void;
  onOpen?: () => void;
  openLabel?: string;
  openTitle?: string;
  photoTitle?: string;
  moveTitle?: string;
  brokenNote?: string;
  corner?: ReactNode;
  priority?: boolean;
  compact?: boolean;
  dense?: boolean;
}) {
  const [failed, setFailed] = useState<Record<string, true>>({});
  const count = slides.length;
  if (count === 0) return null;

  const { current, multiple, go, select, onPointerDown, onPointerUp, consumeSwipeOnOpen } = usePhotoCarouselNav({
    count,
    index,
    onIndexChange,
  });
  const slide = slides[current]!;
  const broken = Boolean(failed[slide.key]);

  const photo = broken ? (
    <PhotoCarouselBroken multiple={multiple} brokenNote={brokenNote} />
  ) : (
    <PhotoCarouselImage
      slide={slide}
      multiple={multiple}
      singleClassName={singleClassName}
      priority={priority}
      current={current}
      photoTitle={photoTitle}
      onOpen={onOpen}
      onError={() => setFailed((prev) => (prev[slide.key] ? prev : { ...prev, [slide.key]: true }))}
    />
  );

  return (
    <div
      className={`relative overflow-hidden bg-subtle ${roundedClassName} ${multiple ? `${frameClassName} touch-pan-y` : ""}`}
      role="region"
      aria-roledescription="carrusel"
      aria-label={multiple ? `${label}. ${moveTitle}` : label}
      title={multiple ? moveTitle : onOpen ? openTitle : photoTitle}
      tabIndex={multiple ? 0 : undefined}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onKeyDown={(event) => {
        if (!multiple) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(-1);
        }
      }}
    >
      {onOpen ? (
        <button
          type="button"
          className={
            multiple
              ? "absolute inset-0 cursor-zoom-in border-0 bg-transparent p-0"
              : "block w-full cursor-zoom-in border-0 bg-transparent p-0"
          }
          aria-label={openLabel}
          title={openTitle}
          onClick={() => {
            if (consumeSwipeOnOpen()) return;
            onOpen();
          }}
        >
          {photo}
        </button>
      ) : (
        photo
      )}
      {corner}
      {multiple ? (
        <PhotoCarouselControls
          slides={slides}
          current={current}
          count={count}
          dense={dense}
          compact={compact}
          moveTitle={moveTitle}
          onGo={go}
          onSelect={select}
        />
      ) : null}
    </div>
  );
}