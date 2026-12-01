import type { CatalogProduct } from "@/lib/catalog";

export type ProductDangerZoneDeleteProps = {
  product: CatalogProduct;
  confirmDelete: boolean;
  setConfirmDelete: (value: boolean) => void;
  deleteAction: (payload: FormData) => void;
  deletePending: boolean;
};