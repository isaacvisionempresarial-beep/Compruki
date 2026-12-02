"use client";
import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel, type PhotoSlide } from "@/components/photo-carousel";
import { ProductGalleryEmptyState } from "@/components/store/product-gallery-empty-state";
import { ProductGalleryCorner } from "@/components/store/product-gallery-corner";
type Props = { product: PublicProduct; slides: PhotoSlide[]; photo: number; onPhotoChange: (index: number) => void; onOpenLightbox: () => void };
export function ProductGalleryMedia({ product, slides, photo, onPhotoChange, onOpenLightbox }: Props) {
  if (slides.length === 0) return <ProductGalleryEmptyState />;
  return (
    <PhotoCarousel slides={slides} label={`Fotos de ${product.title}`} frameClassName="aspect-[4/5] w-full max-h-[70vh] overflow-hidden rounded-[14px]"
      index={photo} onIndexChange={onPhotoChange} onOpen={onOpenLightbox} priority
      corner={<ProductGalleryCorner available={product.available} />} />
  );
}
