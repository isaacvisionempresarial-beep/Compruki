import { formatCop } from "@/lib/format";

export function CartItemRowFooterTotal({ quantity, unit, lineTotal }: { quantity: number; unit: number | null; lineTotal: number | null }) {
  return (
    <p className="text-right">
      <span className="block text-[10px] font-bold tracking-[0.08em] text-muted uppercase">A pagar por este</span>
      <span className="store-display text-lg font-extrabold tabular-nums">{lineTotal === null ? "—" : formatCop(lineTotal)}</span>
      {unit !== null && quantity > 1 ? <span className="mt-0.5 block text-[11px] text-muted">{quantity} × {formatCop(unit)}</span> : null}
    </p>
  );
}
