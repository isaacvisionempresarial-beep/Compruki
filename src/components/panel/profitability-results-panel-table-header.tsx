import { cx } from "@/lib/cx";
import { profitabilityResultGrid } from "@/components/panel/profitability-results-copy";

export function ProfitabilityResultsPanelTableHeader() {
  return (
    <div
      className={cx(
        "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
        profitabilityResultGrid,
      )}
    >
      <span>Producto</span>
      <span className="text-right">Estimado</span>
      <span className="text-right">Utilidad</span>
      <span className="text-right">Devuelto</span>
    </div>
  );
}
