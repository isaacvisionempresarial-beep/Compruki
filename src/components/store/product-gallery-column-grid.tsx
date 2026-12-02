import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
import { ProductGalleryMedia } from "@/components/store/product-gallery-empty";
import { ProductGalleryVideo } from "@/components/store/product-gallery-video";
export type ProductGalleryColumnProps = { product: PublicProduct; slides: PhotoSlide[]; photo: number; onPhotoChange: (index: number) => void; onOpenLightbox: () => void };
export function ProductGalleryColumnGrid({ product, slides, photo, onPhotoChange, onOpenLightbox }: ProductGalleryColumnProps) {
  return (
    <div className="grid gap-3">
      <ProductGalleryMedia product={product} slides={slides} photo={photo} onPhotoChange={onPhotoChange} onOpenLightbox={onOpenLightbox} />
      {product.hasVideo ? <ProductGalleryVideo sku={product.sku} /> : null}
    </div>
  );
}
