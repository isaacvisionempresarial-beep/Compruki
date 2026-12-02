"use client";
import { ProductGalleryColumnGrid, type ProductGalleryColumnProps as Props } from "@/components/store/product-gallery-column-grid";
import { ProductGalleryNote } from "@/components/store/product-gallery-note";
export function ProductGalleryColumn({ product, slides, photo, onPhotoChange, onOpenLightbox }: Props) {
  return (
    <div className="store-rise min-w-0" style={{ animationDelay: "140ms" }}>
      <ProductGalleryColumnGrid product={product} slides={slides} photo={photo} onPhotoChange={onPhotoChange} onOpenLightbox={onOpenLightbox} />
      <ProductGalleryNote count={slides.length} />
    </div>
  );
}
