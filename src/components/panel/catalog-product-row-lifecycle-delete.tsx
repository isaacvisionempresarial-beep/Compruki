"use client";

import { useActionState, useState } from "react";
import type { CatalogProduct } from "@/lib/catalog";
import {
  deleteProductAction,
  type ProductLifecycleState,
} from "@/server/catalog-actions";

const lifecycleInitial: ProductLifecycleState = { error: null, message: null };

export function CatalogRowLifecycleDelete({ product }: { product: CatalogProduct }) {
  const [deleteState, deleteAction, deletePending] = useActionState(deleteProductAction, lifecycleInitial);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (confirmDelete) {
    return (
      <form action={deleteAction} className="contents">
        <input type="hidden" name="id" value={product.id} />
        <button
          type="submit"
          title={
            deleteState.error
              ? deleteState.error
              : "Quita el producto del catálogo. No cobra ni confirma un pedido."
          }
          disabled={deletePending}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-danger px-3 text-sm font-semibold text-on-dark ${
            deletePending ? "cursor-wait opacity-70" : ""
          }`}
        >
          {deletePending ? "…" : "Confirmar"}
        </button>
        <button
          type="button"
          title="No lo quita ni cobra."
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold"
          onClick={() => setConfirmDelete(false)}
        >
          No
        </button>
      </form>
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