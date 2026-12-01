"use client";

import { ProductEditorMediaUploadButtons } from "@/components/panel/product-editor-media-upload-buttons";
import type { ProductEditorMediaUploadProps } from "@/components/panel/product-editor-media-upload-props";

export function ProductEditorMediaUpload({
  imagePickerRef,
  imagesRef,
  videoPickerRef,
  videoRef,
  savedVideo,
  videoPreview,
  onPickImages,
  onPickVideo,
}: ProductEditorMediaUploadProps) {
  return (
    <>
      <ProductEditorMediaUploadButtons
        imagePickerRef={imagePickerRef}
        videoPickerRef={videoPickerRef}
        savedVideo={savedVideo}
        videoPreview={videoPreview}
      />
      <input
        ref={imagePickerRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        multiple
        className="sr-only"
        onChange={onPickImages}
      />
      <input ref={imagesRef} name="images" type="file" multiple className="hidden" tabIndex={-1} aria-hidden="true" />
      <input ref={videoPickerRef} type="file" accept="video/mp4,.mp4" className="sr-only" onChange={onPickVideo} />
      <input ref={videoRef} name="video" type="file" accept="video/mp4,.mp4" className="hidden" tabIndex={-1} aria-hidden="true" />
    </>
  );
}