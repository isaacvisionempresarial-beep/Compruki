"use client";

import { MAX_PRODUCT_IMAGES } from "@/lib/catalog";
import type { RefObject } from "react";

export function ProductEditorMediaUploadButtons({
  imagePickerRef,
  videoPickerRef,
  savedVideo,
  videoPreview,
}: {
  imagePickerRef: RefObject<HTMLInputElement | null>;
  videoPickerRef: RefObject<HTMLInputElement | null>;
  savedVideo: boolean;
  videoPreview: string | null;
}) {
  return (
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
  );
}