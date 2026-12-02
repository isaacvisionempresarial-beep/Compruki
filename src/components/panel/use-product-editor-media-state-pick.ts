import type { ChangeEvent } from "react";
import { pickProductImages, pickProductVideo } from "@/components/panel/use-product-editor-media-handlers";
import type { productEditorMediaDerived } from "@/components/panel/use-product-editor-media-state-derived";
import type { useProductEditorMediaStateRefs } from "@/components/panel/use-product-editor-media-state-refs";

export function productEditorMediaPickHandlers(refs: ReturnType<typeof useProductEditorMediaStateRefs>, derived: ReturnType<typeof productEditorMediaDerived>) {
  async function onPickImages(event: ChangeEvent<HTMLInputElement>) {
    await pickProductImages(event, { imagesRef: refs.imagesRef, previewsRef: refs.previewsRef, savedImageCount: derived.keptSavedCount, pendingCount: refs.pendingPreviews.length, setPhotoIndex: refs.setPhotoIndex, setPendingPreviews: refs.setPendingPreviews, setImageError: refs.setImageError, setImageNote: refs.setImageNote });
  }
  function onPickVideo(event: ChangeEvent<HTMLInputElement>) {
    pickProductVideo(event, { videoRef: refs.videoRef, videoUrlRef: refs.videoUrlRef, setVideoPreview: refs.setVideoPreview, setClearVideo: refs.setClearVideo, setImageError: refs.setImageError, setImageNote: refs.setImageNote });
  }
  return { onPickImages, onPickVideo };
}
