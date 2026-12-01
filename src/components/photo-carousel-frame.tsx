"use client";

import { PhotoCarouselControls } from "@/components/photo-carousel-controls";
import { handlePhotoCarouselKeyDown } from "@/components/photo-carousel-frame-keydown";
import { PhotoCarouselFrameOpen } from "@/components/photo-carousel-frame-open";
import type { PhotoCarouselFrameProps } from "@/components/photo-carousel-frame-types";

export function PhotoCarouselFrame({
  label,
  frameClassName,
  roundedClassName,
  multiple,
  moveTitle,
  openTitle,
  photoTitle,
  onOpen,
  openLabel,
  onPointerDown,
  onPointerUp,
  onGo,
  onSelect,
  consumeSwipeOnOpen,
  photo,
  corner,
  slides,
  current,
  count,
  dense,
  compact,
}: PhotoCarouselFrameProps) {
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
      onKeyDown={(event) => handlePhotoCarouselKeyDown(event, multiple, onGo)}
    >
      {onOpen ? (
        <PhotoCarouselFrameOpen
          multiple={multiple}
          openLabel={openLabel}
          openTitle={openTitle}
          onOpen={onOpen}
          consumeSwipeOnOpen={consumeSwipeOnOpen}
          photo={photo}
        />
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
          onGo={onGo}
          onSelect={onSelect}
        />
      ) : null}
    </div>
  );
}
