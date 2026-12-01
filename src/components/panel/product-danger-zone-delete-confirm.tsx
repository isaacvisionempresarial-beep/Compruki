"use client";

import type { ProductDangerZoneDeleteProps } from "@/components/panel/product-danger-zone-delete-props";

export function ProductDangerZoneDeleteConfirm({
  product,
  setConfirmDelete,
  deleteAction,
  deletePending,
}: Pick<ProductDangerZoneDeleteProps, "product" | "setConfirmDelete" | "deleteAction" | "deletePending">) {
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