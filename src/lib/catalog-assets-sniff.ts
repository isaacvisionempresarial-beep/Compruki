import { MAX_PRODUCT_VIDEO_BYTES, type ProductImageType } from "@/lib/catalog-types";
export function sniffVideo(bytes: Uint8Array) { if (bytes.length < 12 || bytes.length > MAX_PRODUCT_VIDEO_BYTES) return false; return bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70; }
export function sniffImage(bytes: Uint8Array): ProductImageType | null {
  if (bytes.length < 12 || bytes.length > 1_500_000) return null;
  const has = (at: number, ...codes: number[]) => codes.every((code, index) => bytes[at + index] === code);
  if (has(0, 0xff, 0xd8, 0xff)) return "image/jpeg";
  if (has(0, 0x89, 0x50, 0x4e, 0x47)) return "image/png";
  if (has(0, 0x52, 0x49, 0x46, 0x46) && has(8, 0x57, 0x45, 0x42, 0x50)) return "image/webp";
  return null;
}
