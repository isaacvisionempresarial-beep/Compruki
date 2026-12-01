"use client";

import { useEffect, type RefObject } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel, type PhotoSlide } from "@/components/photo-carousel";

export function ProductPhotoLightbox({
  product,
  slides,
  photo,
  onPhotoChange,
  lightboxOpen,
  onLightboxOpenChange,
  dialogRef,
}: {
  product: PublicProduct;
  slides: PhotoSlide[];
  photo: number;
  onPhotoChange: (index: number) => void;
  lightboxOpen: boolean;
  onLightboxOpenChange: (open: boolean) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxOpen) {
      if (typeof dialog.showModal === "function") dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen, dialogRef]);

  return (
    <dialog
      ref={dialogRef}
      className="m-auto max-h-[90vh] w-[min(860px,90vw)] rounded-[14px] border-0 bg-card p-3 shadow-2xl backdrop:bg-primary-dark/70 backdrop:backdrop-blur-sm open:flex open:flex-col"
      title="Verla así no cambia el precio publicado ni crea un pedido."
      onClose={() => onLightboxOpenChange(false)}
      onClick={(event) => {
        if (event.target === dialogRef.current) onLightboxOpenChange(false);
      }}
      aria-label="Foto ampliada"
    >
      <div className="mb-2 flex justify-end">
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-[10px] border-0 bg-subtle text-2xl"
          aria-label="Cerrar"
          title="Cerrarla no cambia el precio publicado ni crea un pedido."
          onClick={() => onLightboxOpenChange(false)}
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
    </dialog>
  );
}