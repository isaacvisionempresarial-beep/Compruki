import { formatCop } from "@/lib/format";
export function CartSummarySectionHeader({ rowCount, payableCount, total }: { rowCount: number; payableCount: number; total: number }) {
  return (
    <div className="border-b border-line bg-gradient-to-br from-accent-tint via-card to-card px-3.5 py-3.5">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase lg:sr-only">Resumen</p>
      <p className="text-sm font-semibold text-muted lg:sr-only">Lo que llevas</p>
      <p className="text-xs text-muted lg:mt-0">
        {rowCount === 0
          ? "Sin productos aún"
          : `${payableCount} de ${rowCount} ${rowCount === 1 ? "producto listo" : "productos listos"}`}
      </p>
      <p className="mt-3 text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">Total al recibir</p>
      <p className="store-display mt-0.5 text-[1.85rem] leading-none font-extrabold tracking-tight tabular-nums">{formatCop(total)}</p>
      <p className="mt-2 text-[11px] leading-4 text-muted">Envío aparte. Confirmar en el pago no cobra.</p>
    </div>
  );
}
