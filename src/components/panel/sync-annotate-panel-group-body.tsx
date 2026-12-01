import type { StoreOrder } from "@/lib/store-order";
import { SyncHead, SyncRow } from "@/components/panel/sync-table";
import type { syncAnnotateGroups } from "@/components/panel/sync-annotate-panel-groups";

export function SyncAnnotatePanelGroupBody({ group, query, visible }: { group: ReturnType<typeof syncAnnotateGroups>[number]; query: string; visible: StoreOrder[] }) {
  if (visible.length === 0) {
    return (
      <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">{query && group.rows.length > 0 ? "Ningún pedido de esta lista coincide con la búsqueda." : group.empty}</p>
      </div>
    );
  }
  return (
    <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card"><SyncHead />
      <ul className="divide-y divide-line">{visible.map((order) => <SyncRow key={order.id} order={order} note={group.warning(order)} cta={group.cta} />)}</ul>
    </div>
  );
}
