import type { PhotoCarouselProps } from "@/components/photo-carousel-props";

export type PhotoCarouselViewPropsResolved = PhotoCarouselProps & {
  singleClassName: string;
  roundedClassName: string;
  openLabel: string;
  openTitle: string;
  photoTitle: string;
  moveTitle: string;
  brokenNote: string;
  priority: boolean;
  compact: boolean;
  dense: boolean;
};
