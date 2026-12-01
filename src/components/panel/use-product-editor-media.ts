"use client";

import { type CatalogProduct } from "@/lib/catalog";
import { useProductEditorMediaState } from "@/components/panel/use-product-editor-media-state";

export { savedMediaNote } from "@/components/panel/use-product-editor-media-handlers";

export function useProductEditorMedia(product: CatalogProduct | null) {
  return useProductEditorMediaState(product);
}

export type ProductEditorMediaBindings = ReturnType<typeof useProductEditorMedia>;
