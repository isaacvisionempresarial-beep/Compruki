"use client";

import type { PublicProduct } from "@/server/catalog-store";
import { PhotoCarousel, type PhotoSlide } from "@/components/photo-carousel";
import { ProductGalleryEmptyState } from "@/components/store/product-gallery-empty-state";

type Props = {
  product: PublicProduct; slides: PhotoSlide[]; photo: number; onPhotoChange: (index: number) => void; onOpenLightbox: () => void;
};

export function ProductGalleryMedia({ product, slides, photo, onPhotoChange, onOpenLightbox }: Props) {
  if (slides.length === 0) return <ProductGalleryEmptyState />;
  return (
    <PhotoCarousel
      slides={slides}
      label={`Fotos de ${product.title}`}
      frameClassName="aspect-[4/5] w-full max-h-[70vh] overflow-hidden rounded-[14px]"
      index={photo} onIndexChange={onPhotoChange} onOpen={onOpenLightbox} priority
      corner={<div className="pointer-events-none absolute top-4 left-4 z-10 rounded-[10px] bg-card/90 px-3 py-2 text-[10px] font-extrabold tracking-[0.08em] text-muted uppercase backdrop-blur-sm">
        {product.available ? "Disponible para pedir" : "No se puede pedir ahora"}
      </div>}
    />
  );
}
