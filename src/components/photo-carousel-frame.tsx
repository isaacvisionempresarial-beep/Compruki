"use client";

import { PhotoCarouselControls } from "@/components/photo-carousel-controls";
import { handlePhotoCarouselKeyDown } from "@/components/photo-carousel-frame-keydown";
import { PhotoCarouselFrameOpen } from "@/components/photo-carousel-frame-open";
import type { PhotoCarouselFrameProps } from "@/components/photo-carousel-frame-types";

export function PhotoCarouselFrame(p: PhotoCarouselFrameProps) {
  const multiple = p.multiple;
  return (
    <div
      className={`relative overflow-hidden bg-subtle ${p.roundedClassName} ${multiple ? `${p.frameClassName} touch-pan-y` : ""}`}
      role="region"
      aria-roledescription="carrusel"
      aria-label={multiple ? `${p.label}. ${p.moveTitle}` : p.label}
      title={multiple ? p.moveTitle : p.onOpen ? p.openTitle : p.photoTitle}
      tabIndex={multiple ? 0 : undefined}
      onPointerDown={p.onPointerDown}
      onPointerUp={p.onPointerUp}
      onKeyDown={(event) => handlePhotoCarouselKeyDown(event, multiple, p.onGo)}
    >
      {p.onOpen ? (
        <PhotoCarouselFrameOpen
          multiple={multiple}
          openLabel={p.openLabel}
          openTitle={p.openTitle}
          onOpen={p.onOpen}
          consumeSwipeOnOpen={p.consumeSwipeOnOpen}
          photo={p.photo}
        />
      ) : (
        p.photo
      )}
      {p.corner}
      {multiple ? (
        <PhotoCarouselControls
          slides={p.slides}
          current={p.current}
          count={p.count}
          dense={p.dense}
          compact={p.compact}
          moveTitle={p.moveTitle}
          onGo={p.onGo}
          onSelect={p.onSelect}
        />
      ) : null}
    </div>
  );
}
