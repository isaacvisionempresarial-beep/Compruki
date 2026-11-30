import {
  awaitsDropiNumber,
  needsClosedDropiNumber,
  needsIncidenceDropiNumber,
  type StoreOrder,
} from "@/lib/store-order";
import { matchesSync } from "@/components/panel/sync-screen-shared";
import { SyncHead, SyncRow } from "@/components/panel/sync-table";

export function SyncAnnotatePanel({ orders, query }: { orders: StoreOrder[]; query: string }) {
  const groups = [
    {
      id: "sync-crear",
      title: "Falta número Dropi",
      hint: "Confirmados, en preparación o en transporte. Un confirmado no pasa a preparación hasta anotarlo. El total guardado no cambia.",
      empty: "No hay pedidos de esa etapa sin número.",
      rows: orders.filter(awaitsDropiNumber),
      warning: (order: StoreOrder) =>
        order.status === "confirmado" ? "Sin número no pasa a preparación." : "Falta el número de Dropi.",
      cta: "Anotar número",
    },
    {
      id: "sync-incidencia",
      title: "Incidencia sin número",
      hint: "Anotar el número no resuelve la incidencia. El total guardado no cambia.",
      empty: "No hay incidencias sin ese número.",
      rows: orders.filter(needsIncidenceDropiNumber),
      warning: () => "Falta el número.",
      cta: "Anotar número",
    },
    {
      id: "sync-cerrado",
      title: "Entregado o devuelto sin número",
      hint: "Ya salieron. Anotar el número no crea otro pedido. El total guardado no cambia.",
      empty: "No hay entregados ni devueltos sin ese número.",
      rows: orders.filter((order) => needsClosedDropiNumber(order) && !awaitsDropiNumber(order)),
      warning: () => "Falta el número.",
      cta: "Anotar número",
    },
  ];

  return (
    <section className="mt-5" aria-labelledby="sync-donde">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Anotar</p>
      <h2 id="sync-donde" className="mt-0.5 text-base font-bold">
        Dónde anotar el número
      </h2>
      <p className="mt-0.5 max-w-2xl text-xs leading-5 text-muted">
        Confirmados en adelante. Los pendientes se confirman en Pedidos. Aquí se copia la entrega y se anota el número a mano. El total guardado no
        cambia.
      </p>
      {groups.map((group) => {
        const visible = group.rows.filter((order) => matchesSync(order, query));
        return (
          <section key={group.id} className="mt-3" aria-labelledby={group.id}>
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Grupo</p>
            <h3 id={group.id} className="mt-0.5 scroll-mt-24 text-sm font-semibold">
              {group.title} ({group.rows.length})
            </h3>
            <p className="mt-0.5 text-xs leading-5 text-muted">{group.hint}</p>
            {visible.length === 0 ? (
              <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
                <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
                <p className="mt-0.5 text-sm text-muted">
                  {query && group.rows.length > 0 ? "Ningún pedido de esta lista coincide con la búsqueda." : group.empty}
                </p>
              </div>
            ) : (
              <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
                <SyncHead />
                <ul className="divide-y divide-line">
                  {visible.map((order) => (
                    <SyncRow key={order.id} order={order} note={group.warning(order)} cta={group.cta} />
                  ))}
                </ul>
              </div>
            )}
          </section>
        );
      })}
    </section>
  );
}