export function ProductBuyBoxVariantLegend({ sizeLabelCap, variant }: { sizeLabelCap: string; variant: string }) {
  return (
    <legend className="w-full"><span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Elección</span>
      <span className="mt-0.5 flex items-baseline justify-between gap-3">
        <span className="text-sm font-bold">{sizeLabelCap}: <span className="font-semibold text-muted">{variant || "elige uno"}</span></span>
        <span className="text-[11px] font-normal text-muted">El precio no cambia.</span>
      </span>
    </legend>
  ); }
