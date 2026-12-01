"use client";

import type { ChangeEvent, RefObject } from "react";
import { MAX_PRODUCT_IMAGES } from "@/lib/catalog";

export function ProductEditorMediaUpload({
  imagePickerRef,
  imagesRef,
  videoPickerRef,
  videoRef,
  savedVideo,
  videoPreview,
  onPickImages,
  onPickVideo,
}: {
  imagePickerRef: RefObject<HTMLInputElement | null>;
  imagesRef: RefObject<HTMLInputElement | null>;
  videoPickerRef: RefObject<HTMLInputElement | null>;
  videoRef: RefObject<HTMLInputElement | null>;
  savedVideo: boolean;
  videoPreview: string | null;
  onPickImages: (event: ChangeEvent<HTMLInputElement>) => void;
  onPickVideo: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
          Fotos · hasta {MAX_PRODUCT_IMAGES} · video MP4
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
            onClick={() => imagePickerRef.current?.click()}
          >
            Agregar fotos
          </button>
          <button
            type="button"
            className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-[12px] font-semibold hover:bg-subtle"
            onClick={() => videoPickerRef.current?.click()}
          >
            {savedVideo || videoPreview ? "Cambiar video" : "Agregar video"}
          </button>
        </div>
      </div>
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