"use client";

import type { ChangeEvent } from "react";
import { type CatalogProduct } from "@/lib/catalog";
import {
  pickProductImages,
  pickProductVideo,
} from "@/components/panel/use-product-editor-media-handlers";
import { productEditorMediaDerived } from "@/components/panel/use-product-editor-media-state-derived";
import { productEditorMediaStateReturn } from "@/components/panel/use-product-editor-media-state-return";
import { useProductEditorMediaStateRefs } from "@/components/panel/use-product-editor-media-state-refs";

export function useProductEditorMediaState(product: CatalogProduct | null) {
  const refs = useProductEditorMediaStateRefs();
  const derived = productEditorMediaDerived(
    product,
    refs.removed,
    refs.pendingPreviews,
    refs.photoIndex,
  );

  async function onPickImages(event: ChangeEvent<HTMLInputElement>) {
    await pickProductImages(event, {
      imagesRef: refs.imagesRef,
      previewsRef: refs.previewsRef,
      savedImageCount: derived.keptSavedCount,
      pendingCount: refs.pendingPreviews.length,
      setPhotoIndex: refs.setPhotoIndex,
      setPendingPreviews: refs.setPendingPreviews,
      setImageError: refs.setImageError,
      setImageNote: refs.setImageNote,
    });
  }

  function onPickVideo(event: ChangeEvent<HTMLInputElement>) {
    pickProductVideo(event, {
      videoRef: refs.videoRef,
      videoUrlRef: refs.videoUrlRef,
      setVideoPreview: refs.setVideoPreview,
      setClearVideo: refs.setClearVideo,
      setImageError: refs.setImageError,
      setImageNote: refs.setImageNote,
    });
  }

  return productEditorMediaStateReturn(refs, derived, onPickImages, onPickVideo);
}
