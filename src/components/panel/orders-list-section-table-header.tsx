import { orderGrid } from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";

export function OrdersListSectionTableHeader() {
  return (
    <div
      className={cx(
        "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
        orderGrid,
      )}
    >
      <span>Pedido</span>
      <span>Cliente</span>
      <span className="text-right">Total guardado</span>
      <span>Estado</span>
      <span>Abrir</span>
    </div>
  );
}
