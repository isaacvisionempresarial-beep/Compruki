"use client";

import { useState } from "react";
import { PHOTO_CAROUSEL_DEFAULTS as D } from "@/components/photo-carousel-defaults";
import type { PhotoCarouselProps } from "@/components/photo-carousel-props";
import { PhotoCarouselView } from "@/components/photo-carousel-view";
import { usePhotoCarouselNav } from "@/components/photo-carousel-use-nav";

export type { PhotoSlide } from "@/components/photo-carousel-types";

export function PhotoCarousel(raw: PhotoCarouselProps) {
  const props = {
    ...raw,
    singleClassName: raw.singleClassName ?? D.singleClassName,
    roundedClassName: raw.roundedClassName ?? D.roundedClassName,
    openLabel: raw.openLabel ?? D.openLabel,
    openTitle: raw.openTitle ?? D.openTitle,
    photoTitle: raw.photoTitle ?? D.photoTitle,
    moveTitle: raw.moveTitle ?? D.moveTitle,
    brokenNote: raw.brokenNote ?? D.brokenNote,
    priority: raw.priority ?? false,
    compact: raw.compact ?? false,
    dense: raw.dense ?? false,
  };
  const [failed, setFailed] = useState<Record<string, true>>({});
  const count = props.slides.length;
  if (count === 0) return null;

  const nav = usePhotoCarouselNav({
    count,
    index: props.index,
    onIndexChange: props.onIndexChange,
  });

  return (
    <PhotoCarouselView
      props={props}
      nav={nav}
      count={count}
      failed={failed}
      onError={(key) => setFailed((prev) => (prev[key] ? prev : { ...prev, [key]: true }))}
    />
  );
}
