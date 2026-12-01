import { queueGrid } from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";

export function OrdersAttentionQueueHeader() {
  return (
    <div
      className={cx(
        "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
        queueGrid,
      )}
    >
      <span>Pedido</span>
      <span>Cliente</span>
      <span>Siguiente paso</span>
      <span className="whitespace-nowrap">Herramienta</span>
    </div>
  );
}