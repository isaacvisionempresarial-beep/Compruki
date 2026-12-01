import type { PhotoSlide } from "@/components/photo-carousel-types";

export type PhotoCarouselControlsProps = {
  slides: PhotoSlide[];
  current: number;
  count: number;
  dense: boolean;
  compact: boolean;
  moveTitle: string;
  onGo: (delta: number) => void;
  onSelect: (index: number) => void;
};