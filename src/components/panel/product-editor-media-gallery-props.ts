import type { Dispatch, SetStateAction } from "react";
import type { CatalogProduct } from "@/lib/catalog";

export type ProductEditorMediaGallerySavedImage = { id: string };

export type ProductEditorMediaGalleryProps = {
  product: CatalogProduct | null;
  savedImages: ProductEditorMediaGallerySavedImage[];
  pendingPreviews: string[];
  shownPhoto: number;
  setPhotoIndex: (index: number) => void;
  removed: string[];
  setRemoved: Dispatch<SetStateAction<string[]>>;
};