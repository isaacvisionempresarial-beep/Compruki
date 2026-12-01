import type { StoreOrder } from "@/lib/store-order";
import { matchesSync } from "@/components/panel/sync-screen-shared";
import { SyncHead, SyncRow } from "@/components/panel/sync-table";
import type { syncAnnotateGroups } from "@/components/panel/sync-annotate-panel-groups";

export function SyncAnnotatePanelGroup({ group, query }: { group: ReturnType<typeof syncAnnotateGroups>[number]; query: string }) {
  const visible = group.rows.filter((order: StoreOrder) => matchesSync(order, query));
  return (
    <section className="mt-3" aria-labelledby={group.id}>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Grupo</p>
      <h3 id={group.id} className="mt-0.5 scroll-mt-24 text-sm font-semibold">{group.title} ({group.rows.length})</h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">{group.hint}</p>
      {visible.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">{query && group.rows.length > 0 ? "Ningún pedido de esta lista coincide con la búsqueda." : group.empty}</p>
        </div>
      ) : (
        <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
          <SyncHead />
          <ul className="divide-y divide-line">
            {visible.map((order) => <SyncRow key={order.id} order={order} note={group.warning(order)} cta={group.cta} />)}
          </ul>
        </div>
      )}
    </section>
  );
}
