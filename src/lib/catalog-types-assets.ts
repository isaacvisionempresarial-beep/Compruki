export const PRODUCT_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const; export type ProductImageType = (typeof PRODUCT_IMAGE_TYPES)[number];
export const MAX_PRODUCT_IMAGES = 6;
export const MAX_PRODUCT_VIDEO_BYTES = 8_000_000;

export type CatalogAsset = { id: string; kind: "image" | "video"; type: ProductImageType | "video/mp4" };
