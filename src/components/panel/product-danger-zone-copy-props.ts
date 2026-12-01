import type { CatalogProduct } from "@/lib/catalog";

export type ProductDangerZoneCopyProps = {
  product: CatalogProduct;
  relatedOrderCount: number;
  canDelete: boolean;
  canManageCommerce: boolean;
  confirmDelete: boolean;
};