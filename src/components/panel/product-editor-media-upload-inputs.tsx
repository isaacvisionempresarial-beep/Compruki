"use client";

import type { ChangeEvent, RefObject } from "react";

export function ProductEditorMediaUploadInputs({
  imagePickerRef,
  imagesRef,
  videoPickerRef,
  videoRef,
  onPickImages,
  onPickVideo,
}: {
  imagePickerRef: RefObject<HTMLInputElement | null>;
  imagesRef: RefObject<HTMLInputElement | null>;
  videoPickerRef: RefObject<HTMLInputElement | null>;
  videoRef: RefObject<HTMLInputElement | null>;
  onPickImages: (event: ChangeEvent<HTMLInputElement>) => void;
  onPickVideo: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <>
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
