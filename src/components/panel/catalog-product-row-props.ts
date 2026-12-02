import type { CatalogProduct } from "@/lib/catalog";
import type { CatalogProductRowDrift } from "@/components/panel/catalog-product-row-props-drift";

export type CatalogProductRowProps = {
  product: CatalogProduct;
  hasOrders: boolean;
  hold: { orders: number; kind: "talla" | "tamano" } | null;
  drift: CatalogProductRowDrift | null;
  openQuestionCount: number;
  canManageCommerce: boolean;
};
