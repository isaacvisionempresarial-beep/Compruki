"use client";

import { AttentionSheet } from "@/components/panel/attention-sheet";
import { DashboardAttentionList } from "@/components/panel/dashboard-attention-list";
import type { DashboardAttentionSectionProps } from "@/components/panel/dashboard-attention-props";

export function DashboardAttentionSection({
  waiting,
  attentionEmpty,
  storeOrders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: DashboardAttentionSectionProps) {
  return (
    <section className="mt-4" aria-labelledby="por-atender">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
          <h2 id="por-atender" className="mt-0.5 text-base font-bold">
            Por atender ({waiting.length})
          </h2>
        </div>
        <p className="max-w-xl text-xs text-muted">
          {canManageOrderMoney
            ? "Misma cola que Pedidos. No se recorta por período. Copiarla no envía."
            : "Misma cola que Pedidos. Flete y costo los guarda el propietario. No se recorta por período."}
        </p>
      </div>
      <DashboardAttentionList
        waiting={waiting}
        attentionEmpty={attentionEmpty}
        storeOrders={storeOrders}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
      <AttentionSheet
        orders={storeOrders}
        guides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}