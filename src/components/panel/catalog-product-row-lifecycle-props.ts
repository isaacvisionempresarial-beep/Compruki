import type { CatalogProduct } from "@/lib/catalog";

export type CatalogRowLifecycleProps = {
  product: CatalogProduct;
  hasOrders: boolean;
  canManageCommerce: boolean;
};