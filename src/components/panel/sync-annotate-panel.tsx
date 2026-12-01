import type { StoreOrder } from "@/lib/store-order";
import { SyncAnnotatePanelGroup } from "@/components/panel/sync-annotate-panel-group";
import { syncAnnotateGroups } from "@/components/panel/sync-annotate-panel-groups";

export function SyncAnnotatePanel({ orders, query }: { orders: StoreOrder[]; query: string }) {
  const groups = syncAnnotateGroups(orders);

  return (
    <section className="mt-5" aria-labelledby="sync-donde">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Anotar</p>
      <h2 id="sync-donde" className="mt-0.5 text-base font-bold">Dónde anotar el número</h2>
      <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
        Confirmados en adelante. Los pendientes se confirman en Pedidos. Aquí se copia la entrega y se anota el número a mano. El total guardado no cambia.
      </p>
      {groups.map((group) => <SyncAnnotatePanelGroup key={group.id} group={group} query={query} />)}
    </section>
  );
}
