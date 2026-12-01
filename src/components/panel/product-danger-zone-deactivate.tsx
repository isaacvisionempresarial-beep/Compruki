"use client";

import type { CatalogProduct } from "@/lib/catalog";

export function ProductDangerZoneDeactivate({
  product,
  deactivateAction,
  deactivatePending,
}: {
  product: CatalogProduct;
  deactivateAction: (payload: FormData) => void;
  deactivatePending: boolean;
}) {
  return (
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
  );
}
