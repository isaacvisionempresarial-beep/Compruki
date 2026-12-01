import type { CatalogProduct, SizeKind } from "@/lib/catalog";
import type { CatalogRowDrift } from "@/components/panel/catalog-screen-derived-types";

export type CatalogSizeHolds = Map<string, { orders: number; kind: SizeKind }>;

export type CatalogProductMatchesQueryArgs = {
  product: CatalogProduct;
  query: string;
  holds: CatalogSizeHolds;
  rowDrift: CatalogRowDrift;
  openQuestionCounts: Record<string, number>;
};