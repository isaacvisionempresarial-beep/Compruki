import type { CatalogProduct } from "@/lib/catalog";

export function productEditorMediaDerived(
  product: CatalogProduct | null,
  removed: string[],
  pendingPreviews: string[],
  photoIndex: number,
) {
  const savedImages = product?.assets.filter((asset) => asset.kind === "image") ?? [];
  const savedVideo = product?.assets.some((asset) => asset.kind === "video") ?? false;
  const keptSavedCount = savedImages.filter((asset) => !removed.includes(asset.id)).length;
  const photoCount = savedImages.length + pendingPreviews.length;
  const shownPhoto = photoCount === 0 ? 0 : ((photoIndex % photoCount) + photoCount) % photoCount;
  return { savedImages, savedVideo, keptSavedCount, shownPhoto };
}
