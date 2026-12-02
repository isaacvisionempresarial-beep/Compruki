import { MAX_PRODUCT_IMAGES, type CatalogAsset, type ProductImageType } from "@/lib/catalog-types";
import { parseAsset } from "@/lib/catalog-assets-parse";

export { sniffImage, sniffVideo } from "@/lib/catalog-assets-sniff";

export function normalizeAssets(raw: unknown, image: ProductImageType | null): CatalogAsset[] {
  const assets = (Array.isArray(raw) ? raw.map(parseAsset) : []).filter((asset): asset is CatalogAsset => asset !== null);
  const video = assets.filter((asset) => asset.kind === "video").pop() ?? null;
  const photos = assets.filter((asset) => asset.kind === "image").slice(0, MAX_PRODUCT_IMAGES);
  if (photos.length === 0 && image) photos.push({ id: "portada", kind: "image", type: image });
  return video ? [...photos, video] : photos;
}
