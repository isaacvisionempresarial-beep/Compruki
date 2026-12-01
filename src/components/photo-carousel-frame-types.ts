import type { PointerEvent, ReactNode } from "react";
import type { PhotoSlide } from "@/components/photo-carousel-types";

export type PhotoCarouselFrameProps = {
  label: string;
  frameClassName: string;
  roundedClassName: string;
  multiple: boolean;
  moveTitle: string;
  openTitle: string;
  photoTitle: string;
  onOpen?: () => void;
  openLabel: string;
  onPointerDown: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLDivElement>) => void;
  onGo: (delta: number) => void;
  onSelect: (index: number) => void;
  consumeSwipeOnOpen: () => boolean;
  photo: ReactNode;
  corner?: ReactNode;
  slides: PhotoSlide[];
  current: number;
  count: number;
  dense: boolean;
  compact: boolean;
};
