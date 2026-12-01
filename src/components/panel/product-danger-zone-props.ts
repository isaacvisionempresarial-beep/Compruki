import type { CatalogProduct } from "@/lib/catalog";

export type ProductDangerZoneProps = {
  product: CatalogProduct;
  relatedOrderCount: number;
  canManageCommerce?: boolean;
};