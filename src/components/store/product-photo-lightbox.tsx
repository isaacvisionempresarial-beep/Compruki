"use client";

import { useEffect, type RefObject } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
import { ProductPhotoLightboxBody } from "@/components/store/product-photo-lightbox-body";

export function ProductPhotoLightbox({
  product,
  slides,
  photo,
  onPhotoChange,
  lightboxOpen,
  onLightboxOpenChange,
  dialogRef,
}: {
  product: PublicProduct;
  slides: PhotoSlide[];
  photo: number;
  onPhotoChange: (index: number) => void;
  lightboxOpen: boolean;
  onLightboxOpenChange: (open: boolean) => void;
  dialogRef: RefObject<HTMLDialogElement | null>;
}) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxOpen) {
      if (typeof dialog.showModal === "function") dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen, dialogRef]);

  return (
    <ProductPhotoLightboxBody
      product={product}
      slides={slides}
      photo={photo}
      onPhotoChange={onPhotoChange}
      onLightboxOpenChange={onLightboxOpenChange}
      dialogRef={dialogRef}
    />
  );
}
