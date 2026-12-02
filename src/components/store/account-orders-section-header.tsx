export function AccountOrdersSectionHeader({ count }: { count: number }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <div>
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pedidos</p>
        <h2 className="mt-0.5 text-base font-bold">Mis pedidos</h2>
      </div>
      {count > 0 ? <p className="text-xs font-semibold text-muted tabular-nums">{count}</p> : null}
    </div>
  );
}
