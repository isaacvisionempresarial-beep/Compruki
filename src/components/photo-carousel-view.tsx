"use client";
import { PhotoCarouselFrame } from "@/components/photo-carousel-frame";
import { photoCarouselViewPhoto } from "@/components/photo-carousel-view-photo";
import type { PhotoCarouselViewProps } from "@/components/photo-carousel-view-props";
export function PhotoCarouselView({ props, nav, count, failed, onError }: PhotoCarouselViewProps) {
  return (
    <PhotoCarouselFrame
      label={props.label} frameClassName={props.frameClassName} roundedClassName={props.roundedClassName}
      multiple={nav.multiple} moveTitle={props.moveTitle} openTitle={props.openTitle} photoTitle={props.photoTitle} onOpen={props.onOpen} openLabel={props.openLabel}
      onPointerDown={nav.onPointerDown} onPointerUp={nav.onPointerUp} onGo={nav.go} onSelect={nav.select}
      consumeSwipeOnOpen={nav.consumeSwipeOnOpen} photo={photoCarouselViewPhoto({ props, nav, failed, onError })} corner={props.corner}
      slides={props.slides} current={nav.current} count={count} dense={props.dense} compact={props.compact} />
  );
}
