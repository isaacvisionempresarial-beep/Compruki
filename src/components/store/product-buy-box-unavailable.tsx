export function ProductBuyBoxUnavailable() {
  return (
    <div className="mt-3 rounded-[10px] bg-coral-tint px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</p>
      <p className="mt-0.5 text-sm font-semibold text-coral-strong">
        Este producto está publicado, pero ahora no se puede pedir. El precio publicado no cambia.
      </p>
    </div>
  ); }