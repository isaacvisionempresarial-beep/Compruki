import type { usePhotoCarouselNav } from "@/components/photo-carousel-use-nav";
import type { PhotoCarouselViewPropsResolved } from "@/components/photo-carousel-view-types";

export type PhotoCarouselViewNav = ReturnType<typeof usePhotoCarouselNav>;

export type PhotoCarouselViewProps = {
  props: PhotoCarouselViewPropsResolved;
  nav: PhotoCarouselViewNav;
  count: number;
  failed: Record<string, true>;
  onError: (key: string) => void; };