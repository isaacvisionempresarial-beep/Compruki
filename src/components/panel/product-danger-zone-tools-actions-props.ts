import type { CatalogProduct } from "@/lib/catalog";

export type ProductDangerZoneToolsActionsProps = {
  product: CatalogProduct;
  canDelete: boolean;
  canManageCommerce: boolean;
  confirmDelete: boolean;
  setConfirmDelete: (value: boolean) => void;
  deleteAction: (payload: FormData) => void;
  deletePending: boolean;
  deactivateAction: (payload: FormData) => void;
  deactivatePending: boolean;
  available: boolean;
};
