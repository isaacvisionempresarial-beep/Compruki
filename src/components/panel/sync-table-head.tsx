import { syncGrid } from "@/components/panel/sync-screen-shared";
import { cx } from "@/lib/cx";

export function SyncHead() {
  return (
    <div className={cx("hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid", syncGrid)}>
      <span>Pedido</span>
      <span>Cliente</span>
      <span>Estado</span>
      <span>Número</span>
      <span>Herramienta</span>
    </div>
  );
}
