import type { SizeKind } from "@/lib/catalog";

export type PublicProduct = {
  id: string;
  title: string;
  description: string;
  highlights: string;
  answers: string;
  sku: string;
  category: string;
  price: number;
  available: boolean;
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
};
