"use client";

import { DashboardAttentionRow } from "@/components/panel/dashboard-attention-row";
import type { DashboardAttentionWaitingRow } from "@/components/panel/dashboard-attention-shared";
import type { CostGuide, PriceGuide, StoreOrder } from "@/lib/store-order";

export function DashboardAttentionList({
  waiting,
  attentionEmpty,
  storeOrders,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  waiting: DashboardAttentionWaitingRow[];
  attentionEmpty: boolean;
  storeOrders: StoreOrder[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  if (waiting.length === 0) {
    return (
      <div className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">
          {attentionEmpty
            ? "No hay pedidos esperando un dato o una herramienta."
            : "Ningún pedido de la cola coincide con la búsqueda."}
        </p>
      </div>
    );
  }

  return (
    <ul className="elevate-1 mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
      {waiting.map((row) => (
        <DashboardAttentionRow
          key={row.order.id}
          row={row}
          storeOrders={storeOrders}
          priceGuides={priceGuides}
          costGuides={costGuides}
          canManageOrderMoney={canManageOrderMoney}
        />
      ))}
    </ul>
  );
}