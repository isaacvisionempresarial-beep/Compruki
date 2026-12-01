import type { CatalogProduct } from "@/lib/catalog";

export type CatalogProductRowIdentityProps = {
  product: CatalogProduct;
  meta: string;
  hold: { orders: number; kind: "talla" | "tamano" } | null;
  openQuestionCount: number;
  hasOrders: boolean;
  canManageCommerce: boolean;
};