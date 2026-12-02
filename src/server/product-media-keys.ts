import path from "node:path";
import type { ProductImageType } from "@/lib/catalog";

export const PRODUCT_MEDIA_BUCKET = "product-media", localImagesDir = path.join(process.cwd(), "data", "images");

export type MediaContentType = ProductImageType | "video/mp4";

export function extensionFor(contentType: MediaContentType) { return contentType === "image/png" ? ".png" : contentType === "image/webp" ? ".webp" : contentType === "video/mp4" ? ".mp4" : ".jpg"; }

export const mediaObjectKey = (tenantId: string, productId: string, assetId: string, contentType: MediaContentType) => `${tenantId}/${productId}/${assetId}${extensionFor(contentType)}`;

export const mediaObjectPrefix = (tenantId: string, productId: string) => `${tenantId}/${productId}`;

/** Ruta local histórica: data/images/{productId} o {productId}--{assetId} */
export function localAssetPath(productId: string, assetId: string) {
  if (!/^prd_[a-z0-9]+$/i.test(productId)) return null;
  return assetId === "portada" ? path.join(localImagesDir, productId) : assetId === "video" || /^ast_[a-z0-9]+$/i.test(assetId) ? path.join(localImagesDir, `${productId}--${assetId}`) : null;
}

export function localImagesDirectory() { return localImagesDir; }
