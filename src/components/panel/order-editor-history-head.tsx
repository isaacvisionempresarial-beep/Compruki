import { orderHistoryGrid } from "@/components/panel/order-editor-shared";
import { cx } from "@/lib/cx";

export function OrderEditorHistoryHead() {
  return (
    <div className={cx("hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid", orderHistoryGrid)}>
      <span>Fecha</span>
      <span>Quién</span>
      <span>Cambio</span>
    </div>
  );
}
