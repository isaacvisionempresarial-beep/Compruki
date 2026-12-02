"use client";

export function CatalogRowLifecycleDeactivateButton({ error, hasOrders, pending }: { error: string | null; hasOrders: boolean; pending: boolean }) {
  return (
    <button
      type="submit" disabled={pending}
      title={error ? error : hasOrders ? "Hay pedidos con este producto; no se puede eliminar. Desactivar no cambia el precio ni la publicación." : "No se puede pedir. No cambia el precio ni la publicación."}
      className={`inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-canvas ${pending ? "cursor-wait opacity-70" : ""}`}
    >
      {pending ? "…" : "Desactivar"}
    </button>
  );
}
