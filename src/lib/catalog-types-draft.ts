import type { ProductDraftMoney } from "@/lib/catalog-types-draft-money";

export type SizeKind = "talla" | "tamano";

export type ProductDraft = ProductDraftMoney & {
  id?: string;
  title: string; description: string; highlights: string; answers: string;
  sku: string; externalRef: string; category: string;
  published: boolean; available: boolean;
  variants: string[];
  sizeKind: SizeKind | "";
};
