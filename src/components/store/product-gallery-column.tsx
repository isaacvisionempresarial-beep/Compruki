"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
import { ProductGalleryMedia } from "@/components/store/product-gallery-empty";
import { ProductGalleryNote } from "@/components/store/product-gallery-note";

type Props = { product: PublicProduct; slides: PhotoSlide[]; photo: number; onPhotoChange: (index: number) => void; onOpenLightbox: () => void };

export function ProductGalleryColumn({ product, slides, photo, onPhotoChange, onOpenLightbox }: Props) {
  return (
    <div className="store-rise min-w-0" style={{ animationDelay: "140ms" }}>
      <div className="grid gap-3">
        <ProductGalleryMedia product={product} slides={slides} photo={photo} onPhotoChange={onPhotoChange} onOpenLightbox={onOpenLightbox} />
        {product.hasVideo ? (
          <>
            <video controls preload="metadata" title="Verlo no cambia el precio publicado ni crea un pedido." className="max-h-[70vh] w-full rounded-[14px] bg-subtle" src={`/tienda/video/${product.sku}`}>Tu navegador no reproduce este video.</video>
            <p className="text-xs leading-5 text-muted">Verlo no cambia el precio publicado ni crea un pedido.</p>
          </>
        ) : null}
      </div>
      <ProductGalleryNote count={slides.length} />
    </div>
  );
}
