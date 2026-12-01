import { MAX_PRODUCT_VIDEO_BYTES, type ProductImageType } from "@/lib/catalog-types";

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
