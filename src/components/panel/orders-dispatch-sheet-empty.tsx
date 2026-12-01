export function DispatchSheetEmpty() {
  return (
    <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">
        En este período no hay pedidos en curso para copiar. Los pendientes siguen en Por atender.
      </p>
    </div>
  );
}
