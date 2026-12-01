import { randomUUID } from "node:crypto";
import { MAX_PRODUCT_IMAGES, type CatalogProduct } from "@/lib/catalog";
import type { MediaUpdate } from "@/server/catalog-store-io-types";
import { mediaRemovals } from "@/server/catalog-store-io-media-removes";
import { applyVideoAndCover, type MediaWrite } from "@/server/catalog-store-io-media-video";
export function applyMedia(current: CatalogProduct | undefined, productId: string, media: MediaUpdate) {
  const removeIds = new Set(media.removeIds);
  const assets = (current?.assets ?? []).filter((asset) => !removeIds.has(asset.id) && !((media.clearVideo || media.video) && asset.kind === "video"));
  const notes: string[] = [], writes: MediaWrite[] = [], removes = mediaRemovals(current, removeIds, media);
  if (removeIds.size > 0) notes.push(removeIds.size === 1 ? "Quitó un archivo del producto." : "Quitó archivos del producto.");
  if (media.addImages.length > MAX_PRODUCT_IMAGES - assets.filter((asset) => asset.kind === "image").length) return { error: `Puedes publicar hasta ${MAX_PRODUCT_IMAGES} fotos.`, assets, image: null, notes, writes, removes };
  if (!/^prd_[a-z0-9]+$/i.test(productId)) return { error: "No se pudo guardar la imagen.", assets, image: null, notes, writes, removes };
  for (const image of media.addImages) {
    const id = assets.some((asset) => asset.kind === "image") ? `ast_${randomUUID().slice(0, 8)}` : "portada";
    assets.push({ id, kind: "image", type: image.type }); writes.push({ assetId: id, bytes: image.bytes, contentType: image.type });
  }
  if (media.addImages.length > 0) notes.push(media.addImages.length === 1 ? "Quedó una imagen del producto." : `Quedaron ${media.addImages.length} imágenes del producto.`);
  return { error: null, assets, image: applyVideoAndCover(current, media, assets, writes, notes), notes, writes, removes };
}
