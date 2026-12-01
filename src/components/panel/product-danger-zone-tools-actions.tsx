"use client";

import type { CatalogProduct } from "@/lib/catalog";
import { ProductDangerZoneDeactivate } from "@/components/panel/product-danger-zone-deactivate";
import { ProductDangerZoneDelete } from "@/components/panel/product-danger-zone-delete";

export function ProductDangerZoneToolsActions({
  product,
  canDelete,
  canManageCommerce,
  confirmDelete,
  setConfirmDelete,
  deleteAction,
  deletePending,
  deactivateAction,
  deactivatePending,
  available,
}: {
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
}) {
  if (canDelete && canManageCommerce) {
    return (
      <ProductDangerZoneDelete
        product={product}
        confirmDelete={confirmDelete}
        setConfirmDelete={setConfirmDelete}
        deleteAction={deleteAction}
        deletePending={deletePending}
      />
    );
  }
  if (!available) return null;
  return (
    <ProductDangerZoneDeactivate
      product={product}
      deactivateAction={deactivateAction}
      deactivatePending={deactivatePending}
    />
  );
}
