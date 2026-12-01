import type { CatalogProduct } from "@/lib/catalog";
import type { MediaContentType } from "@/server/product-media";
import type { MediaUpdate } from "@/server/catalog-store-io-types";

export type MediaRemove = { assetId: string; contentType: MediaContentType };

export function mediaRemovals(
  current: CatalogProduct | undefined,
  removeIds: Set<string>,
  media: MediaUpdate,
): MediaRemove[] {
  const removes: MediaRemove[] = [];
  for (const asset of current?.assets ?? []) {
    if (!removeIds.has(asset.id) && !(asset.kind === "video" && (media.clearVideo || media.video))) continue;
    removes.push({ assetId: asset.id, contentType: asset.type });
  }
  return removes;
}
