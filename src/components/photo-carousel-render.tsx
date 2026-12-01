"use client";

import { PhotoCarouselBroken, PhotoCarouselImage } from "@/components/photo-carousel-slide";
import type { PhotoSlide } from "@/components/photo-carousel-types";

export function renderPhotoCarouselSlide({
  slide,
  broken,
  multiple,
  singleClassName,
  priority,
  current,
  photoTitle,
  brokenNote,
  onOpen,
  onError,
}: {
  slide: PhotoSlide;
  broken: boolean;
  multiple: boolean;
  singleClassName: string;
  priority: boolean;
  current: number;
  photoTitle: string;
  brokenNote: string;
  onOpen?: () => void;
  onError: () => void;
}) {
  if (broken) {
    return <PhotoCarouselBroken multiple={multiple} brokenNote={brokenNote} />;
  }
  return (
    <PhotoCarouselImage
      slide={slide}
      multiple={multiple}
      singleClassName={singleClassName}
      priority={priority}
      current={current}
      photoTitle={photoTitle}
      onOpen={onOpen}
      onError={onError}
    />
  );
}
