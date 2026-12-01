"use client";

import { useState, type ReactNode } from "react";
import { PhotoCarouselFrame } from "@/components/photo-carousel-frame";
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
    <PhotoCarouselFrame
      label={label}
      frameClassName={frameClassName}
      roundedClassName={roundedClassName}
      multiple={multiple}
      moveTitle={moveTitle}
      openTitle={openTitle}
      photoTitle={photoTitle}
      onOpen={onOpen}
      openLabel={openLabel}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onGo={go}
      onSelect={select}
      consumeSwipeOnOpen={consumeSwipeOnOpen}
      photo={photo}
      corner={corner}
      slides={slides}
      current={current}
      count={count}
      dense={dense}
      compact={compact}
    />
  );
}