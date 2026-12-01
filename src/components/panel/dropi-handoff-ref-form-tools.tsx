"use client";

import type { StoreOrder } from "@/lib/store-order";

export function DropiRefFormTools({
  order,
  refPending,
  canSave,
}: {
  order: StoreOrder;
  refPending: boolean;
  canSave: boolean;
}) {
  return (
    <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button
        type="submit"
        name="intent"
        value="guardar"
        title="Anotarlo no envía el pedido ni cobra. El total guardado no cambia."
        disabled={refPending || !canSave}
        className={`inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark ${
          refPending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed"
        }`}
      >
        Anotar número
      </button>
      {order.providerRef ? (
        <button
          type="submit"
          name="intent"
          value="quitar"
          disabled={refPending}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold disabled:cursor-wait"
        >
          Quitar número
        </button>
      ) : null}
    </nav>
  );
}
