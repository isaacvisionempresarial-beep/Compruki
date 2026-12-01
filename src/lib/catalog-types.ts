import type { SizeKind } from "@/lib/catalog-types-draft";
import type { CatalogAsset, ProductImageType } from "@/lib/catalog-types-assets";
import type { PriceHistoryEntry } from "@/lib/catalog-types-history";

export type { SizeKind, ProductDraft } from "@/lib/catalog-types-draft";
export type { PriceHistoryEntry } from "@/lib/catalog-types-history";

export { PRODUCT_IMAGE_TYPES, MAX_PRODUCT_IMAGES, MAX_PRODUCT_VIDEO_BYTES } from "@/lib/catalog-types-assets";
export type { CatalogAsset, ProductImageType } from "@/lib/catalog-types-assets";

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
  shipping: number; commissions: number;
  published: boolean; available: boolean;
  image: ProductImageType | null;
  assets: CatalogAsset[];
  variants: string[];
  sizeKind?: SizeKind;
  createdAt: string; updatedAt: string;
  history: PriceHistoryEntry[];
};
