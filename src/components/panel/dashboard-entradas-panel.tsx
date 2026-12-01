"use client";

import Link from "next/link";
import { syncSectionHref } from "@/lib/store-order";
import type { DashboardEntradasPanelProps } from "@/components/panel/dashboard-entradas-panel-props";

export function DashboardEntradasPanel({
  orderWorkYours,
  orderWorkOwnerMoney,
  syncWorkCount,
  canManageOrderMoney,
}: DashboardEntradasPanelProps) {
  return (
    <section className="mt-4" aria-labelledby="entradas">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Entradas</p>
          <h2 id="entradas" className="mt-0.5 text-base font-bold">Dónde se trabaja</h2>
        </div>
        <p className="text-xs text-muted">No cambian con el período.</p>
      </div>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        <li>
          <Link href="/panel/pedidos#por-atender" className="elevate-1 block rounded-[12px] border border-line bg-card px-3 py-2.5 hover:bg-canvas">
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pedidos</span>
              <span className="text-sm font-extrabold tabular-nums">{orderWorkYours}</span>
            </span>
            <span className="mt-1 block text-sm font-bold">Por atender</span>
            <span className="mt-0.5 block text-[11px] leading-4 text-muted">
              {canManageOrderMoney
                ? "Un pedido, un siguiente paso."
                : orderWorkOwnerMoney > 0
                  ? `${orderWorkOwnerMoney} con flete/costo/recaudo lo guarda el propietario.`
                  : "Estado, entrega, talla y aviso."}
            </span>
          </Link>
        </li>
        <li>
          <Link href={syncSectionHref("sync-crear")} className="elevate-1 block rounded-[12px] border border-line bg-card px-3 py-2.5 hover:bg-canvas">
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sincronización</span>
              <span className="text-sm font-extrabold tabular-nums">{syncWorkCount}</span>
            </span>
            <span className="mt-1 block text-sm font-bold">Sin número Dropi</span>
            <span className="mt-0.5 block text-[11px] leading-4 text-muted">
              Anotar a mano. No se envía desde aquí.
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}