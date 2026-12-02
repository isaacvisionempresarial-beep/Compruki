"use client";
import type { RefObject } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
import { ProductPhotoLightboxBody } from "@/components/store/product-photo-lightbox-body";
import { useProductPhotoLightboxDialog } from "@/components/store/product-photo-lightbox-dialog";
export function ProductPhotoLightbox({ product, slides, photo, onPhotoChange, lightboxOpen, onLightboxOpenChange, dialogRef }: {
  product: PublicProduct; slides: PhotoSlide[]; photo: number; onPhotoChange: (index: number) => void; lightboxOpen: boolean; onLightboxOpenChange: (open: boolean) => void; dialogRef: RefObject<HTMLDialogElement | null>;
}) {
  useProductPhotoLightboxDialog(dialogRef, lightboxOpen);
  return (
    <ProductPhotoLightboxBody product={product} slides={slides} photo={photo} onPhotoChange={onPhotoChange} onLightboxOpenChange={onLightboxOpenChange} dialogRef={dialogRef} />
  );
}
