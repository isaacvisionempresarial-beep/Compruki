import type { ChangeEvent } from "react";
import type { CatalogAsset } from "@/lib/catalog";
import type { useProductEditorMediaStateRefs } from "@/components/panel/use-product-editor-media-state-refs";

type Refs = ReturnType<typeof useProductEditorMediaStateRefs>;

export function productEditorMediaStateReturn(
  refs: Refs,
  derived: {
    savedImages: CatalogAsset[];
    savedVideo: boolean;
    keptSavedCount: number;
    shownPhoto: number;
  },
  onPickImages: (event: ChangeEvent<HTMLInputElement>) => Promise<void>,
  onPickVideo: (event: ChangeEvent<HTMLInputElement>) => void,
) {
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
    savedImages: derived.savedImages,
    savedVideo: derived.savedVideo,
    shownPhoto: derived.shownPhoto,
  };
}
