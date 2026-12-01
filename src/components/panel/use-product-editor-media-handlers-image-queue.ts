import type { ProductEditorImageHandlerContext } from "@/components/panel/use-product-editor-media-handlers-image-types";

/** Agrega las fotos preparadas al input de archivos y a las vistas previas. */
export function queueProductImageFiles(ctx: ProductEditorImageHandlerContext, prepared: File[]) {
  const transfer = new DataTransfer();
  if (ctx.imagesRef.current?.files) for (const file of ctx.imagesRef.current.files) transfer.items.add(file);
  for (const file of prepared) transfer.items.add(file);
  if (ctx.imagesRef.current) ctx.imagesRef.current.files = transfer.files;
  const urls = prepared.map((file) => URL.createObjectURL(file)); ctx.previewsRef.current.push(...urls);
  ctx.setPhotoIndex(ctx.savedImageCount + ctx.pendingCount); ctx.setPendingPreviews((current) => [...current, ...urls]); ctx.setImageError(null);
}
