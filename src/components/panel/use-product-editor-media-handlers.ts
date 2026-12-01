"use client";

import type { ChangeEvent } from "react";
import { MAX_PRODUCT_IMAGES } from "@/lib/catalog";
import type { ProductEditorImageHandlerContext } from "@/components/panel/use-product-editor-media-handlers-image-types";
import { prepareAndQueueProductImages } from "@/components/panel/use-product-editor-media-handlers-image-pick";

export { savedMediaNote } from "@/components/panel/use-product-editor-media-handlers-note";
export { pickProductVideo } from "@/components/panel/use-product-editor-media-handlers-video";
export type { ProductEditorImageHandlerContext } from "@/components/panel/use-product-editor-media-handlers-image-types";

export async function pickProductImages(event: ChangeEvent<HTMLInputElement>, ctx: ProductEditorImageHandlerContext) {
  const picked = [...(event.target.files ?? [])]; event.target.value = "";
  if (picked.length === 0) return;
  const queued = ctx.imagesRef.current?.files?.length ?? 0;
  if (ctx.savedImageCount + queued + picked.length > MAX_PRODUCT_IMAGES) return ctx.setImageError(`Puedes guardar hasta ${MAX_PRODUCT_IMAGES} fotos.`);
  await prepareAndQueueProductImages(ctx, picked);
}
