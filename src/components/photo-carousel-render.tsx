"use client";

import { PhotoCarouselBroken, PhotoCarouselImage } from "@/components/photo-carousel-slide";
import type { PhotoSlide } from "@/components/photo-carousel-types";

type Props = {
  slide: PhotoSlide; broken: boolean; multiple: boolean; singleClassName: string; priority: boolean;
  current: number; photoTitle: string; brokenNote: string; onOpen?: () => void; onError: () => void;
};

export function renderPhotoCarouselSlide({ slide, broken, multiple, singleClassName, priority, current, photoTitle, brokenNote, onOpen, onError }: Props) {
  if (broken) return <PhotoCarouselBroken multiple={multiple} brokenNote={brokenNote} />;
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
