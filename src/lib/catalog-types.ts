export type PriceHistoryEntry = {
  id: string;
  changedAt: string;
  actorName: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  published: boolean;
  available: boolean;
  summary: string;
};

export const PRODUCT_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export type ProductImageType = (typeof PRODUCT_IMAGE_TYPES)[number];
export const MAX_PRODUCT_IMAGES = 6;
export const MAX_PRODUCT_VIDEO_BYTES = 8_000_000;

export type CatalogAsset = {
  id: string;
  kind: "image" | "video";
  type: ProductImageType | "video/mp4";
};

export type SizeKind = "talla" | "tamano";

export type CatalogProduct = {
  id: string;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  externalRef: string;
  category: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  published: boolean;
  available: boolean;
  image: ProductImageType | null;
  assets: CatalogAsset[];
  variants: string[];
  sizeKind?: SizeKind;
  createdAt: string;
  updatedAt: string;
  history: PriceHistoryEntry[];
};

export type ProductDraft = {
  id?: string;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  externalRef: string;
  category: string;
  price: number;
  cost: number;
  shipping: number;
  commissions: number;
  published: boolean;
  available: boolean;
  variants: string[];
  sizeKind: SizeKind | "";
};