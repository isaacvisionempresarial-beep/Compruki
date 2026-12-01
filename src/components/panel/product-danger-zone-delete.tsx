"use client";

import type { CatalogProduct } from "@/lib/catalog";

export function ProductDangerZoneDelete({
  product,
  confirmDelete,
  setConfirmDelete,
  deleteAction,
  deletePending,
}: {
  product: CatalogProduct;
  confirmDelete: boolean;
  setConfirmDelete: (value: boolean) => void;
  deleteAction: (payload: FormData) => void;
  deletePending: boolean;
}) {
  if (confirmDelete) {
    return (
      <form action={deleteAction} className="contents">
        <input type="hidden" name="id" value={product.id} />
        <button
          type="submit"
          title="Eliminarlo quita la ficha. No cobra."
          disabled={deletePending}
          className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-danger px-3 text-sm font-semibold text-on-dark ${
            deletePending ? "cursor-wait opacity-70" : ""
          }`}
        >
          {deletePending ? "Eliminando…" : "Sí, eliminar"}
        </button>
        <button
          type="button"
          title="Cancelar no elimina el producto ni cobra."
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold"
          onClick={() => setConfirmDelete(false)}
        >
          Cancelar
        </button>
      </form>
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
