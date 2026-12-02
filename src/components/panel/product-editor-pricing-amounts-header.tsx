import { cx } from "@/lib/cx";
import { formatCop } from "@/lib/format";

export function ProductEditorPricingAmountsHeader({ margin }: { margin: number | null }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Precio y estado</p>
      <p className={cx("text-sm font-bold tabular-nums", margin !== null && margin < 0 ? "text-warning" : "text-accent-strong")}>Margen {margin === null ? "—" : formatCop(margin)}</p>
    </div>
  ); }
