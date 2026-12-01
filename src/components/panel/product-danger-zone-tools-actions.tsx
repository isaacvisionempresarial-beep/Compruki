"use client";

import type { ProductDangerZoneToolsActionsProps } from "@/components/panel/product-danger-zone-tools-actions-props";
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
}: ProductDangerZoneToolsActionsProps) {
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
