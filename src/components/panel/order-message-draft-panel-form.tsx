"use client";

import { runCustomerDraftAction } from "@/server/order-agent-actions";

export function OrderMessageDraftPanelForm({
  orderNumber,
  enabled,
}: {
  orderNumber: string;
  enabled: boolean;
}) {
  return (
    <form action={runCustomerDraftAction} className="mt-2">
      <input type="hidden" name="orderNumber" value={orderNumber} />
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          title="Generarlo no envía el mensaje."
          disabled={!enabled}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          Generar borrador
        </button>
      </nav>
    </form>
  );
}