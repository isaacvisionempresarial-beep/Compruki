"use client";

import type { Dispatch, SetStateAction } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { PhotoCarousel } from "@/components/photo-carousel";
import { ProductEditorMediaGalleryRemove } from "@/components/panel/product-editor-media-gallery-remove";
import { ProductEditorMediaGalleryEmpty } from "@/components/panel/product-editor-media-gallery-empty";
import { productEditorMediaGallerySlides } from "@/components/panel/product-editor-media-gallery-slides";

type SavedImage = { id: string };

export function ProductEditorMediaGallery({
  product,
  savedImages,
  pendingPreviews,
  shownPhoto,
  setPhotoIndex,
  removed,
  setRemoved,
}: {
  product: CatalogProduct | null;
  savedImages: SavedImage[];
  pendingPreviews: string[];
  shownPhoto: number;
  setPhotoIndex: (index: number) => void;
  removed: string[];
  setRemoved: Dispatch<SetStateAction<string[]>>;
}) {
  if (savedImages.length === 0 && pendingPreviews.length === 0) {
    return <ProductEditorMediaGalleryEmpty />;
  }

  return (
    <div className="mt-2">
      <PhotoCarousel
        slides={productEditorMediaGallerySlides(product?.sku, savedImages, pendingPreviews)}
        label="Fotos del producto"
        photoTitle="Foto del producto"
        moveTitle="Pasar foto"
        brokenNote="No se pudo cargar"
        frameClassName="h-[min(16rem,40vh)] w-full max-w-md"
        singleClassName="max-h-[16rem] w-full object-contain"
        roundedClassName="rounded-[10px]"
        index={shownPhoto}
        onIndexChange={setPhotoIndex}
      />
      <ProductEditorMediaGalleryRemove
        savedImages={savedImages}
        shownPhoto={shownPhoto}
        removed={removed}
        setRemoved={setRemoved}
      />
    </div>
  );
}