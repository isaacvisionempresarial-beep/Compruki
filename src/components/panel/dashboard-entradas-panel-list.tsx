"use client";

import { syncSectionHref } from "@/lib/store-order";
import { DashboardEntradasPanelCard } from "@/components/panel/dashboard-entradas-panel-card";
import type { DashboardEntradasPanelProps } from "@/components/panel/dashboard-entradas-panel-props";

export function DashboardEntradasPanelList({ orderWorkYours, orderWorkOwnerMoney, syncWorkCount, canManageOrderMoney }: DashboardEntradasPanelProps) {
  const hint = canManageOrderMoney ? "Un pedido, un siguiente paso." : orderWorkOwnerMoney > 0 ? `${orderWorkOwnerMoney} con flete/costo/recaudo lo guarda el propietario.` : "Estado, entrega, talla y aviso.";
  return (
    <ul className="mt-2 grid gap-2 sm:grid-cols-2">
      <DashboardEntradasPanelCard href="/panel/pedidos#por-atender" label="Pedidos" count={orderWorkYours} title="Por atender" hint={hint} />
      <DashboardEntradasPanelCard href={syncSectionHref("sync-crear")} label="Sincronización" count={syncWorkCount} title="Sin número Dropi" hint="Anotar a mano. No se envía desde aquí." />
    </ul>
  );
}
