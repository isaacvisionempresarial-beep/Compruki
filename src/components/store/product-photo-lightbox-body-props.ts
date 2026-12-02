import type { RefObject } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import type { PhotoSlide } from "@/components/photo-carousel";
export type ProductPhotoLightboxBodyProps = {
  product: PublicProduct; slides: PhotoSlide[]; photo: number; onPhotoChange: (index: number) => void;
  onLightboxOpenChange: (open: boolean) => void; dialogRef: RefObject<HTMLDialogElement | null>;
};
