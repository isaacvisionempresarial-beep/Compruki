"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
import { ProductGalleryMedia } from "@/components/store/product-gallery-empty";

export function ProductGalleryColumn({
  product,
  slides,
  photo,
  onPhotoChange,
  onOpenLightbox,
}: {
  product: PublicProduct;
  slides: PhotoSlide[];
  photo: number;
  onPhotoChange: (index: number) => void;
  onOpenLightbox: () => void;
}) {
  return (
    <div className="store-rise min-w-0" style={{ animationDelay: "140ms" }}>
      <div className="grid gap-3">
        <ProductGalleryMedia
          product={product}
          slides={slides}
          photo={photo}
          onPhotoChange={onPhotoChange}
          onOpenLightbox={onOpenLightbox}
        />
        {product.hasVideo ? (
          <>
            <video controls preload="metadata" title="Verlo no cambia el precio publicado ni crea un pedido." className="max-h-[70vh] w-full rounded-[14px] bg-subtle" src={`/tienda/video/${product.sku}`}>
              Tu navegador no reproduce este video.
            </video>
            <p className="text-xs leading-5 text-muted">Verlo no cambia el precio publicado ni crea un pedido.</p>
          </>
        ) : null}
      </div>
      <p className="mt-3 flex items-center gap-2 text-[11px] text-muted">
        <span aria-hidden="true">▣</span>
        {slides.length > 1
          ? "Fotos del catálogo, completas. Las flechas las pasan en el mismo espacio. Verlas no cambia el precio publicado ni crea un pedido."
          : slides.length === 1
            ? "Foto del catálogo, completa. Amplía para verla mejor. Verla no cambia el precio publicado ni crea un pedido."
            : "Cuando haya foto revisada, aparece aquí."}
      </p>
    </div>
  );
}
