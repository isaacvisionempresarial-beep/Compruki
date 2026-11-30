import {
  MAX_PRODUCT_IMAGES,
  MAX_PRODUCT_VIDEO_BYTES,
  PRODUCT_IMAGE_TYPES,
  type CatalogAsset,
  type ProductImageType,
} from "@/lib/catalog-types";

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

export function sniffVideo(bytes: Uint8Array) {
  if (bytes.length < 12 || bytes.length > MAX_PRODUCT_VIDEO_BYTES) return false;
  return bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70;
}

export function sniffImage(bytes: Uint8Array): ProductImageType | null {
  if (bytes.length < 12 || bytes.length > 1_500_000) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  const png = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  if (png) return "image/png";
  const webp =
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;
  if (webp) return "image/webp";
  return null;
}