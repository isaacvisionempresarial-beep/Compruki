"use client";

import { ProductDangerZoneDeleteConfirm } from "@/components/panel/product-danger-zone-delete-confirm";
import type { ProductDangerZoneDeleteProps } from "@/components/panel/product-danger-zone-delete-props";

export function ProductDangerZoneDelete({
  product,
  confirmDelete,
  setConfirmDelete,
  deleteAction,
  deletePending,
}: ProductDangerZoneDeleteProps) {
  if (confirmDelete) {
    return (
      <ProductDangerZoneDeleteConfirm
        product={product}
        setConfirmDelete={setConfirmDelete}
        deleteAction={deleteAction}
        deletePending={deletePending}
      />
    );
  }
  return (
    <button
      type="button"
      title="Todavía no elimina. No cobra."
      className="inline-flex h-9 items-center justify-center rounded-[10px] border border-danger bg-card px-3 text-sm font-semibold text-danger"
      onClick={() => setConfirmDelete(true)}
    >
      Eliminar producto
    </button>
  );
}