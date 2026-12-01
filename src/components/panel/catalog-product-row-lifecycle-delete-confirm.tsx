"use client";

import type { CatalogProduct } from "@/lib/catalog";
import type { ProductLifecycleState } from "@/server/catalog-actions";

export function CatalogRowLifecycleDeleteConfirm({
  product,
  deleteState,
  deleteAction,
  deletePending,
  setConfirmDelete,
}: {
  product: CatalogProduct;
  deleteState: ProductLifecycleState;
  deleteAction: (payload: FormData) => void;
  deletePending: boolean;
  setConfirmDelete: (value: boolean) => void;
}) {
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