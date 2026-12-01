import {
  MAX_PRODUCT_IMAGES,
  PRODUCT_IMAGE_TYPES,
  type CatalogAsset,
  type ProductImageType,
} from "@/lib/catalog-types";

export { sniffImage, sniffVideo } from "@/lib/catalog-assets-sniff";

export function normalizeAssets(raw: unknown, image: ProductImageType | null): CatalogAsset[] {
  const images: CatalogAsset[] = [];
  let video: CatalogAsset | null = null;
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (!item || typeof item !== "object") continue;
      const record = item as { id?: unknown; kind?: unknown; type?: unknown };
      const id = typeof record.id === "string" ? record.id : "";
      if (record.kind === "video" && record.type === "video/mp4" && id === "video") {
        video = { id, kind: "video", type: "video/mp4" };
        continue;
      }
      const type = PRODUCT_IMAGE_TYPES.find((entry) => entry === record.type);
      if (record.kind === "image" && type && (id === "portada" || /^ast_[a-z0-9]+$/i.test(id))) {
        images.push({ id, kind: "image", type });
      }
    }
  }
  const photos = images.slice(0, MAX_PRODUCT_IMAGES);
  if (photos.length === 0 && image) photos.push({ id: "portada", kind: "image", type: image });
  return video ? [...photos, video] : photos;
}
