"use client";

import { handlePhotoCarouselKeyDown } from "@/components/photo-carousel-frame-keydown";
import { PhotoCarouselFrameInner } from "@/components/photo-carousel-frame-inner";
import type { PhotoCarouselFrameProps } from "@/components/photo-carousel-frame-types";

export function PhotoCarouselFrame(p: PhotoCarouselFrameProps) {
  const { multiple } = p;
  return (
    <div className={`relative overflow-hidden bg-subtle ${p.roundedClassName} ${multiple ? `${p.frameClassName} touch-pan-y` : ""}`}
      role="region" aria-roledescription="carrusel" aria-label={multiple ? `${p.label}. ${p.moveTitle}` : p.label} tabIndex={multiple ? 0 : undefined}
      title={multiple ? p.moveTitle : p.onOpen ? p.openTitle : p.photoTitle} onPointerDown={p.onPointerDown} onPointerUp={p.onPointerUp} onKeyDown={(event) => handlePhotoCarouselKeyDown(event, multiple, p.onGo)}>
      <PhotoCarouselFrameInner {...p} />
    </div>
  );
}
