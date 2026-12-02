"use client";

import { type CatalogProduct } from "@/lib/catalog";
import { productEditorMediaDerived } from "@/components/panel/use-product-editor-media-state-derived";
import { productEditorMediaPickHandlers } from "@/components/panel/use-product-editor-media-state-pick";
import { productEditorMediaStateReturn } from "@/components/panel/use-product-editor-media-state-return";
import { useProductEditorMediaStateRefs } from "@/components/panel/use-product-editor-media-state-refs";

export function useProductEditorMediaState(product: CatalogProduct | null) {
  const refs = useProductEditorMediaStateRefs(); const derived = productEditorMediaDerived(product, refs.removed, refs.pendingPreviews, refs.photoIndex);
  const { onPickImages, onPickVideo } = productEditorMediaPickHandlers(refs, derived);

  return productEditorMediaStateReturn(refs, derived, onPickImages, onPickVideo);
}
