import type { SizeKind } from "@/lib/catalog";

export type PublicProduct = {
  id: string;
  title: string;
  description: string;
  highlights: string;
  includes: string;
  usage: string;
  answers: string;
  sku: string;
  category: string;
  dropiShipGroupId: string;
  dropiShipGroupLabel: string;
  price: number;
  available: boolean;
  /** Tope de compra (1–5); respeta stock manual si está > 0. */
  maxOrderQty: number;
  hasImage: boolean;
  images: { id: string }[];
  hasVideo: boolean;
  variants: string[];
  sizeKind: SizeKind | null;
};

export type OrderableProduct = {
  sku: string;
  title: string;
  price: number;
  variants: string[];
  sizeKind: SizeKind | null;
  warehouseCity: string;
  supplierContact: string;
  stock: number;
  dropiShipGroupLabel: string;
};
