import type { PhotoSlide } from "@/components/photo-carousel-types";

export function PhotoCarouselBroken({
  multiple,
  brokenNote,
}: {
  multiple: boolean;
  brokenNote: string;
}) {
  return (
    <div
      className={
        multiple
          ? "grid h-full w-full place-items-center px-3 text-center"
          : "grid min-h-36 w-full place-items-center px-3 text-center"
      }
    >
      <span>
        <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</span>
        <span className="mt-0.5 block text-xs font-semibold text-muted">Sin foto</span>
        <span className="mt-1 block text-[11px] leading-4 text-muted">{brokenNote}</span>
      </span>
    </div>
  );
}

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