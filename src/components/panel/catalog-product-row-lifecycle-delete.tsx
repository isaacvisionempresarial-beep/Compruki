"use client";

import { useActionState, useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import { deleteProductAction, type ProductLifecycleState } from "@/server/catalog-actions";
import { CatalogRowLifecycleDeleteConfirm } from "@/components/panel/catalog-product-row-lifecycle-delete-confirm";

const lifecycleInitial: ProductLifecycleState = { error: null, message: null };

export function CatalogRowLifecycleDelete({ product }: { product: CatalogProduct }) {
  const [deleteState, deleteAction, deletePending] = useActionState(deleteProductAction, lifecycleInitial);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (confirmDelete) {
    return (
      <CatalogRowLifecycleDeleteConfirm
        product={product}
        deleteState={deleteState}
        deleteAction={deleteAction}
        deletePending={deletePending}
        setConfirmDelete={setConfirmDelete}
      />
    );
  }

  return (
    <button
      type="button"
      title="Todavía no elimina. No cobra."
      className="inline-flex h-9 items-center justify-center rounded-[10px] border border-danger bg-card px-3 text-sm font-semibold text-danger hover:bg-danger-tint"
      onClick={() => setConfirmDelete(true)}
    >
      Eliminar
    </button>
  );
}