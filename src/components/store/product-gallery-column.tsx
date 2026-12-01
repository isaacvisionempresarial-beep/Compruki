"use client";
import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
import { ProductGalleryMedia } from "@/components/store/product-gallery-empty";
import { ProductGalleryNote } from "@/components/store/product-gallery-note";
import { ProductGalleryVideo } from "@/components/store/product-gallery-video";
type Props = { product: PublicProduct; slides: PhotoSlide[]; photo: number; onPhotoChange: (index: number) => void; onOpenLightbox: () => void };
export function ProductGalleryColumn({ product, slides, photo, onPhotoChange, onOpenLightbox }: Props) {
  return (
    <div className="store-rise min-w-0" style={{ animationDelay: "140ms" }}>
      <div className="grid gap-3">
        <ProductGalleryMedia product={product} slides={slides} photo={photo} onPhotoChange={onPhotoChange} onOpenLightbox={onOpenLightbox} />
        {product.hasVideo ? <ProductGalleryVideo sku={product.sku} /> : null}
      </div>
      <ProductGalleryNote count={slides.length} />
    </div>
  );
}
