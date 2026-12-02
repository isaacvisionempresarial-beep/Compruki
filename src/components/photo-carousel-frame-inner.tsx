"use client";

import { PhotoCarouselControls } from "@/components/photo-carousel-controls";
import { PhotoCarouselFrameOpen } from "@/components/photo-carousel-frame-open";
import type { PhotoCarouselFrameProps } from "@/components/photo-carousel-frame-types";

export function PhotoCarouselFrameInner(p: PhotoCarouselFrameProps) {
  return (
    <>
      {p.onOpen ? <PhotoCarouselFrameOpen multiple={p.multiple} openLabel={p.openLabel} openTitle={p.openTitle} onOpen={p.onOpen} consumeSwipeOnOpen={p.consumeSwipeOnOpen} photo={p.photo} /> : p.photo}
      {p.corner}
      {p.multiple ? <PhotoCarouselControls slides={p.slides} current={p.current} count={p.count} dense={p.dense} compact={p.compact} moveTitle={p.moveTitle} onGo={p.onGo} onSelect={p.onSelect} /> : null}
    </>
  );
}
