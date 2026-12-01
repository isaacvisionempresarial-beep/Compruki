import type { CatalogProduct } from "@/lib/catalog";
import type { StoredSkuLine } from "@/lib/store-order";

export type SkuCostApplyProps = {
  product: CatalogProduct;
  lines: StoredSkuLine[];
  amounts: { cost: string; shipping: string; commissions: string };
  costPreview: string;
  canManageCommerce: boolean;
};