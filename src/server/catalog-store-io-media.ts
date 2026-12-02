import { MAX_PRODUCT_IMAGES, type CatalogProduct } from "@/lib/catalog";
import type { MediaUpdate } from "@/server/catalog-store-io-types";
import { addMediaImages } from "@/server/catalog-store-io-media-images";
import { mediaRemovals } from "@/server/catalog-store-io-media-removes";
import { applyVideoAndCover, type MediaWrite } from "@/server/catalog-store-io-media-video";
export function applyMedia(current: CatalogProduct | undefined, productId: string, media: MediaUpdate) {
  const removeIds = new Set(media.removeIds), writes: MediaWrite[] = [], removes = mediaRemovals(current, removeIds, media);
  const assets = (current?.assets ?? []).filter((asset) => !removeIds.has(asset.id) && !((media.clearVideo || media.video) && asset.kind === "video"));
  const notes: string[] = removeIds.size === 0 ? [] : [removeIds.size === 1 ? "Quitó un archivo del producto." : "Quitó archivos del producto."];
  if (media.addImages.length > MAX_PRODUCT_IMAGES - assets.filter((asset) => asset.kind === "image").length) return { error: `Puedes publicar hasta ${MAX_PRODUCT_IMAGES} fotos.`, assets, image: null, notes, writes, removes };
  if (!/^prd_[a-z0-9]+$/i.test(productId)) return { error: "No se pudo guardar la imagen.", assets, image: null, notes, writes, removes };
  addMediaImages(assets, media, writes, notes);
  return { error: null, assets, image: applyVideoAndCover(current, media, assets, writes, notes), notes, writes, removes };
}
