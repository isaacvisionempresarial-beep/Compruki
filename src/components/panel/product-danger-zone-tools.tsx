"use client";

import type { CatalogProduct } from "@/lib/catalog";

export function ProductDangerZoneTools({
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
  return (
    <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      {canDelete && canManageCommerce ? (
        confirmDelete ? (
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
        ) : (
          <button
            type="button"
            title="Todavía no elimina. No cobra."
            className="inline-flex h-9 items-center justify-center rounded-[10px] border border-danger bg-card px-3 text-sm font-semibold text-danger"
            onClick={() => setConfirmDelete(true)}
          >
            Eliminar producto
          </button>
        )
      ) : available ? (
        <form action={deactivateAction} className="contents">
          <input type="hidden" name="id" value={product.id} />
          <button
            type="submit"
            title="No cambia el precio ni la publicación. No cobra."
            disabled={deactivatePending}
            className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold ${
              deactivatePending ? "cursor-wait opacity-70" : ""
            }`}
          >
            {deactivatePending ? "Guardando…" : "Marcar como no disponible"}
          </button>
        </form>
      ) : null}
    </nav>
  );
}