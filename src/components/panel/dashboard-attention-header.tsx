export function DashboardAttentionHeader({ count, canManageOrderMoney }: { count: number; canManageOrderMoney: boolean }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
        <h2 id="por-atender" className="mt-0.5 text-base font-bold">Por atender ({count})</h2>
      </div>
      <p className="max-w-xl text-xs text-muted">{canManageOrderMoney ? "Misma cola que Pedidos. No se recorta por período. Copiarla no envía." : "Misma cola que Pedidos. Flete y costo los guarda el propietario. No se recorta por período."}</p>
    </div>
  );
}
