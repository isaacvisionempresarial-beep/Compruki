"use client";
import type { ProductPhotoLightboxBodyProps } from "@/components/store/product-photo-lightbox-body-props";
import { ProductPhotoLightboxContent } from "@/components/store/product-photo-lightbox-content";
export function ProductPhotoLightboxBody({ product, slides, photo, onPhotoChange, onLightboxOpenChange, dialogRef }: ProductPhotoLightboxBodyProps) {
  return (
    <dialog ref={dialogRef} aria-label="Foto ampliada"
      className="m-auto max-h-[90vh] w-[min(860px,90vw)] rounded-[14px] border-0 bg-card p-3 shadow-2xl backdrop:bg-primary-dark/70 backdrop:backdrop-blur-sm open:flex open:flex-col"
      title="Verla así no cambia el precio publicado ni crea un pedido." onClose={() => onLightboxOpenChange(false)}
      onClick={(event) => { if (event.target === dialogRef.current) onLightboxOpenChange(false); }}>
      <ProductPhotoLightboxContent product={product} slides={slides} photo={photo} onPhotoChange={onPhotoChange} onClose={() => onLightboxOpenChange(false)} />
    </dialog>
  );
}
