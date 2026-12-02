import type { StoreOrder } from "@/lib/store-order"; import { matchesSync } from "@/components/panel/sync-screen-shared";
import { SyncAnnotatePanelGroupBody } from "@/components/panel/sync-annotate-panel-group-body";
import type { syncAnnotateGroups } from "@/components/panel/sync-annotate-panel-groups";

export function SyncAnnotatePanelGroup({ group, query }: { group: ReturnType<typeof syncAnnotateGroups>[number]; query: string }) {
  const visible = group.rows.filter((order: StoreOrder) => matchesSync(order, query));
  return (
    <section className="mt-3" aria-labelledby={group.id}>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Grupo</p>
      <h3 id={group.id} className="mt-0.5 scroll-mt-24 text-sm font-semibold">{group.title} ({group.rows.length})</h3>
      <p className="mt-0.5 text-xs leading-5 text-muted">{group.hint}</p>
      <SyncAnnotatePanelGroupBody group={group} query={query} visible={visible} />
    </section>
  );
}
