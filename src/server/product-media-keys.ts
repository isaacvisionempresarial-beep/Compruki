import path from "node:path";
import type { ProductImageType } from "@/lib/catalog";

export const PRODUCT_MEDIA_BUCKET = "product-media";

export const localImagesDir = path.join(process.cwd(), "data", "images");

export type MediaContentType = ProductImageType | "video/mp4";

export function extensionFor(contentType: MediaContentType) {
  if (contentType === "image/png") return ".png";
  if (contentType === "image/webp") return ".webp";
  if (contentType === "video/mp4") return ".mp4";
  return ".jpg";
}

export function mediaObjectKey(tenantId: string, productId: string, assetId: string, contentType: MediaContentType) {
  const ext = extensionFor(contentType);
  return `${tenantId}/${productId}/${assetId}${ext}`;
}

export function mediaObjectPrefix(tenantId: string, productId: string) {
  return `${tenantId}/${productId}`;
}

/** Ruta local histórica: data/images/{productId} o {productId}--{assetId} */
export function localAssetPath(productId: string, assetId: string) {
  if (!/^prd_[a-z0-9]+$/i.test(productId)) return null;
  if (assetId === "portada") return path.join(localImagesDir, productId);
  if (assetId === "video" || /^ast_[a-z0-9]+$/i.test(assetId)) {
    return path.join(localImagesDir, `${productId}--${assetId}`);
  }
  return null;
}

export function localImagesDirectory() {
  return localImagesDir;
}
