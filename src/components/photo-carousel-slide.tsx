export { PhotoCarouselBroken } from "@/components/photo-carousel-slide-broken";

import type { PhotoSlide } from "@/components/photo-carousel-types";

export function PhotoCarouselImage({
  slide,
  multiple,
  singleClassName,
  priority,
  current,
  photoTitle,
  onOpen,
  onError,
}: {
  slide: PhotoSlide;
  multiple: boolean;
  singleClassName: string;
  priority: boolean;
  current: number;
  photoTitle: string;
  onOpen?: () => void;
  onError: () => void;
}) {
  return (
    // Ruta local dinámica + Sin foto en onError; next/image no aporta aquí.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={slide.src}
      alt={slide.alt}
      className={multiple ? "h-full w-full object-contain" : singleClassName}
      fetchPriority={priority && current === 0 ? "high" : "auto"}
      draggable={false}
      title={onOpen ? undefined : photoTitle}
      onError={onError}
    />
  );
}