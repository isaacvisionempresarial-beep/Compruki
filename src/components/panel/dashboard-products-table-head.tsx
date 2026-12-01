import { cx } from "@/lib/cx";
import { homeProductGrid } from "@/components/panel/dashboard-product-helpers";

export function DashboardProductsTableHead() {
  return (
    <div
      className={cx(
        "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
        homeProductGrid,
      )}
    >
      <span>Producto</span>
      <span className="text-right">Margen estimado</span>
      <span className="text-right">Utilidad realizada</span>
      <span className="text-right">Devuelto</span>
    </div>
  );
}
