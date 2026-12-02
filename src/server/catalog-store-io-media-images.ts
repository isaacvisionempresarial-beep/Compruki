import { randomUUID } from "node:crypto";
import type { CatalogProduct } from "@/lib/catalog";
import type { MediaUpdate } from "@/server/catalog-store-io-types";
import type { MediaWrite } from "@/server/catalog-store-io-media-video";

export function addMediaImages(assets: CatalogProduct["assets"], media: MediaUpdate, writes: MediaWrite[], notes: string[]) {
  for (const image of media.addImages) {
    const id = assets.some((asset) => asset.kind === "image") ? `ast_${randomUUID().slice(0, 8)}` : "portada";
    assets.push({ id, kind: "image", type: image.type }); writes.push({ assetId: id, bytes: image.bytes, contentType: image.type });
  }
  if (media.addImages.length > 0) notes.push(media.addImages.length === 1 ? "Quedó una imagen del producto." : `Quedaron ${media.addImages.length} imágenes del producto.`);
}
