"use client";

import type { ChangeEvent, Dispatch, MutableRefObject, RefObject, SetStateAction } from "react";
import { MAX_PRODUCT_IMAGES } from "@/lib/catalog";
import { prepareProductImage } from "@/lib/prepare-image";
import { savedMediaNote } from "@/components/panel/use-product-editor-media-handlers-note";

export { savedMediaNote } from "@/components/panel/use-product-editor-media-handlers-note";
export { pickProductVideo } from "@/components/panel/use-product-editor-media-handlers-video";

type ImageHandlerContext = {
  imagesRef: RefObject<HTMLInputElement | null>;
  previewsRef: MutableRefObject<string[]>;
  savedImageCount: number;
  pendingCount: number;
  setPhotoIndex: (value: number) => void;
  setPendingPreviews: Dispatch<SetStateAction<string[]>>;
  setImageError: (value: string | null) => void;
  setImageNote: (value: string | null) => void;
};

export async function pickProductImages(event: ChangeEvent<HTMLInputElement>, ctx: ImageHandlerContext) {
  const picked = [...(event.target.files ?? [])];
  event.target.value = "";
  if (picked.length === 0) return;
  const queued = ctx.imagesRef.current?.files?.length ?? 0;
  if (ctx.savedImageCount + queued + picked.length > MAX_PRODUCT_IMAGES) {
    ctx.setImageError(`Puedes guardar hasta ${MAX_PRODUCT_IMAGES} fotos.`);
    return;
  }
  const prepared: File[] = [];
  let reduced = false;
  for (const file of picked) {
    const result = await prepareProductImage(file);
    if ("error" in result) {
      ctx.setImageError(result.error);
      return;
    }
    prepared.push(result.file);
    reduced = reduced || result.reduced;
  }
  const transfer = new DataTransfer();
  if (ctx.imagesRef.current?.files) {
    for (const file of ctx.imagesRef.current.files) transfer.items.add(file);
  }
  for (const file of prepared) transfer.items.add(file);
  if (ctx.imagesRef.current) ctx.imagesRef.current.files = transfer.files;
  const urls = prepared.map((file) => URL.createObjectURL(file));
  ctx.previewsRef.current.push(...urls);
  ctx.setPhotoIndex(ctx.savedImageCount + ctx.pendingCount);
  ctx.setPendingPreviews((current) => [...current, ...urls]);
  ctx.setImageError(null);
  ctx.setImageNote(savedMediaNote("fotos", reduced));
}
