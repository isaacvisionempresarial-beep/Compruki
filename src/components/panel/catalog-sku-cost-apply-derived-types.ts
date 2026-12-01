import type { CatalogProduct } from "@/lib/catalog";
import type { StoredSkuLine } from "@/lib/store-order";
import type { SkuCostState } from "@/server/store-actions";

export type DeriveSkuCostApplyViewInput = {
  product: CatalogProduct;
  lines: StoredSkuLine[];
  amounts: { cost: string; shipping: string; commissions: string };
  state: SkuCostState;
};