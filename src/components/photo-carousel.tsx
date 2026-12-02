"use client";
import { useState } from "react";
import type { PhotoCarouselProps } from "@/components/photo-carousel-props";
import { resolvePhotoCarouselProps } from "@/components/photo-carousel-resolve";
import { PhotoCarouselView } from "@/components/photo-carousel-view";
import { usePhotoCarouselNav } from "@/components/photo-carousel-use-nav";
export type { PhotoSlide } from "@/components/photo-carousel-types";
export function PhotoCarousel(raw: PhotoCarouselProps) {
  const props = resolvePhotoCarouselProps(raw);
  const [failed, setFailed] = useState<Record<string, true>>({}), count = props.slides.length;
  if (count === 0) return null;
  const nav = usePhotoCarouselNav({ count, index: props.index, onIndexChange: props.onIndexChange });
  return <PhotoCarouselView props={props} nav={nav} count={count} failed={failed} onError={(key) => setFailed((prev) => (prev[key] ? prev : { ...prev, [key]: true }))} />;
}
