import type { ReactNode } from "react";
import type { PhotoSlide } from "@/components/photo-carousel-types";

export type PhotoCarouselProps = {
  slides: PhotoSlide[];
  label: string;
  frameClassName: string;
  singleClassName?: string;
  roundedClassName?: string;
  index?: number;
  onIndexChange?: (index: number) => void;
  onOpen?: () => void;
  openLabel?: string;
  openTitle?: string;
  photoTitle?: string;
  moveTitle?: string;
  brokenNote?: string;
  corner?: ReactNode;
  priority?: boolean;
  compact?: boolean;
  dense?: boolean;
};
