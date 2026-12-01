import type { CatalogProduct } from "@/lib/catalog";
import type { MediaContentType } from "@/server/product-media";
import type { MediaUpdate } from "@/server/catalog-store-io-types";

export type MediaWrite = { assetId: string; bytes: Buffer; contentType: MediaContentType };

/** Aplica el video, agrega notas y devuelve el tipo de la portada (o null). */
export function applyVideoAndCover(current: CatalogProduct | undefined, media: MediaUpdate, assets: CatalogProduct["assets"], writes: MediaWrite[], notes: string[]) {
  if (media.video) {
    assets.push({ id: "video", kind: "video", type: "video/mp4" }); writes.push({ assetId: "video", bytes: media.video, contentType: "video/mp4" });
    notes.push("Quedó un video del producto.");
  } else if (media.clearVideo && current?.assets.some((asset) => asset.kind === "video")) notes.push("Quitó el video del producto.");

  const cover = assets.find((asset) => asset.kind === "image");
  return cover && cover.type !== "video/mp4" ? cover.type : null;
}
