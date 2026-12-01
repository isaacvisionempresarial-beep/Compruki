"use client";

import type { ChangeEvent, Dispatch, MutableRefObject, RefObject, SetStateAction } from "react";
import { savedMediaNote } from "@/components/panel/use-product-editor-media-handlers-note";

type VideoHandlerContext = {
  videoRef: RefObject<HTMLInputElement | null>;
  videoUrlRef: MutableRefObject<string | null>;
  setVideoPreview: (value: string | null) => void;
  setClearVideo: (value: boolean) => void;
  setImageError: (value: string | null) => void;
  setImageNote: (value: string | null) => void;
};

export function pickProductVideo(event: ChangeEvent<HTMLInputElement>, ctx: VideoHandlerContext) {
  const picked = event.target.files?.[0];
  event.target.value = "";
  if (!picked) return;
  if (picked.size > 8_000_000) {
    ctx.setImageError("El video puede pesar hasta 8 MB.");
    return;
  }
  if (picked.type && picked.type !== "video/mp4") {
    ctx.setImageError("El video tiene que ser MP4.");
    return;
  }
  const transfer = new DataTransfer();
  transfer.items.add(picked);
  if (ctx.videoRef.current) ctx.videoRef.current.files = transfer.files;
  if (ctx.videoUrlRef.current) URL.revokeObjectURL(ctx.videoUrlRef.current);
  const url = URL.createObjectURL(picked);
  ctx.videoUrlRef.current = url;
  ctx.setVideoPreview(url);
  ctx.setClearVideo(false);
  ctx.setImageError(null);
  ctx.setImageNote(savedMediaNote("video", false));
}
