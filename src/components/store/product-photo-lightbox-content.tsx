"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel, type PhotoSlide } from "@/components/photo-carousel";

export function ProductPhotoLightboxContent({
  product,
  slides,
  photo,
  onPhotoChange,
  onClose,
}: {
  product: PublicProduct;
  slides: PhotoSlide[];
  photo: number;
  onPhotoChange: (index: number) => void;
  onClose: () => void;
}) {
  return (
    <>
      <div className="mb-2 flex justify-end">
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-[10px] border-0 bg-subtle text-2xl"
          aria-label="Cerrar"
          title="Cerrarla no cambia el precio publicado ni crea un pedido."
          onClick={onClose}
        >
          ×
        </button>
      </div>
      {slides.length > 0 ? (
        <PhotoCarousel
          slides={slides}
          label={`Fotos de ${product.title}`}
          frameClassName="h-[min(77vh,42rem)] w-full"
          singleClassName="mx-auto max-h-[77vh] w-full object-contain"
          roundedClassName="rounded-[14px]"
          index={photo}
          onIndexChange={onPhotoChange}
        />
      ) : null}
      <p className="mt-2 text-xs leading-5 text-muted">Verla así no cambia el precio publicado ni crea un pedido.</p>
    </>
  );
}
