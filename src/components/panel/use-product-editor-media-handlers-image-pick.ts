import { prepareProductImage } from "@/lib/prepare-image";
import type { ProductEditorImageHandlerContext } from "@/components/panel/use-product-editor-media-handlers-image-types";
import { queueProductImageFiles } from "@/components/panel/use-product-editor-media-handlers-image-queue";
import { savedMediaNote } from "@/components/panel/use-product-editor-media-handlers-note";

export async function prepareAndQueueProductImages(ctx: ProductEditorImageHandlerContext, picked: File[]) {
  const prepared: File[] = []; let reduced = false;
  for (const file of picked) {
    const result = await prepareProductImage(file);
    if ("error" in result) return ctx.setImageError(result.error);
    prepared.push(result.file); reduced = reduced || result.reduced;
  }
  queueProductImageFiles(ctx, prepared);
  ctx.setImageNote(savedMediaNote("fotos", reduced));
}
