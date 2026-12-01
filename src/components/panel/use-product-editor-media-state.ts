"use client";

import type { ChangeEvent } from "react";
import { type CatalogProduct } from "@/lib/catalog";
import {
  pickProductImages,
  pickProductVideo,
} from "@/components/panel/use-product-editor-media-handlers";
import { productEditorMediaDerived } from "@/components/panel/use-product-editor-media-state-derived";
import { useProductEditorMediaStateRefs } from "@/components/panel/use-product-editor-media-state-refs";

export function useProductEditorMediaState(product: CatalogProduct | null) {
  const refs = useProductEditorMediaStateRefs();
  const { savedImages, savedVideo, keptSavedCount, shownPhoto } = productEditorMediaDerived(
    product,
    refs.removed,
    refs.pendingPreviews,
    refs.photoIndex,
  );

  async function onPickImages(event: ChangeEvent<HTMLInputElement>) {
    await pickProductImages(event, {
      imagesRef: refs.imagesRef,
      previewsRef: refs.previewsRef,
      savedImageCount: keptSavedCount,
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

  return {
    imagesRef: refs.imagesRef,
    imagePickerRef: refs.imagePickerRef,
    videoRef: refs.videoRef,
    videoPickerRef: refs.videoPickerRef,
    pendingPreviews: refs.pendingPreviews,
    videoPreview: refs.videoPreview,
    imageNote: refs.imageNote,
    imageError: refs.imageError,
    removed: refs.removed,
    photoIndex: refs.photoIndex,
    clearVideo: refs.clearVideo,
    setPhotoIndex: refs.setPhotoIndex,
    setRemoved: refs.setRemoved,
    setClearVideo: refs.setClearVideo,
    onPickImages,
    onPickVideo,
    savedImages,
    savedVideo,
    shownPhoto,
  };
}
