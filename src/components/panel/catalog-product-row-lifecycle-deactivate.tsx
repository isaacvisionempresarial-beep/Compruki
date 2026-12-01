"use client";

import type { CatalogProduct } from "@/lib/catalog";
import type { ProductLifecycleState } from "@/server/catalog-actions";

export function CatalogRowLifecycleDeactivate({
  product,
  hasOrders,
  deactivateState,
  deactivateAction,
  deactivatePending,
}: {
  product: CatalogProduct;
  hasOrders: boolean;
  deactivateState: ProductLifecycleState;
  deactivateAction: (payload: FormData) => void;
  deactivatePending: boolean;
}) {
  return (
    <form action={deactivateAction} className="contents">
      <input type="hidden" name="id" value={product.id} />
      <button
        type="submit"
        disabled={deactivatePending}
        title={
          deactivateState.error
            ? deactivateState.error
            : hasOrders
              ? "Hay pedidos con este producto; no se puede eliminar. Desactivar no cambia el precio ni la publicación."
              : "No se puede pedir. No cambia el precio ni la publicación."
        }
        className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas ${
          deactivatePending ? "cursor-wait opacity-70" : ""
        }`}
      >
        {deactivatePending ? "…" : "Desactivar"}
      </button>
    </form>
  );
}