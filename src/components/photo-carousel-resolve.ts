import { PHOTO_CAROUSEL_DEFAULTS as D } from "@/components/photo-carousel-defaults";
import type { PhotoCarouselProps } from "@/components/photo-carousel-props";

export function resolvePhotoCarouselProps(raw: PhotoCarouselProps) {
  return {
    ...raw, singleClassName: raw.singleClassName ?? D.singleClassName, roundedClassName: raw.roundedClassName ?? D.roundedClassName,
    openLabel: raw.openLabel ?? D.openLabel, openTitle: raw.openTitle ?? D.openTitle,
    photoTitle: raw.photoTitle ?? D.photoTitle, moveTitle: raw.moveTitle ?? D.moveTitle, brokenNote: raw.brokenNote ?? D.brokenNote,
    priority: raw.priority ?? false, compact: raw.compact ?? false, dense: raw.dense ?? false,
  }; }
