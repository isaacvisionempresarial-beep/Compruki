import { canNoteDropiNumber, normalizeProviderRef, type StoreOrder } from "@/lib/store-order";
import { matchesSync } from "@/components/panel/sync-screen-shared";
import { SyncHead, SyncRow } from "@/components/panel/sync-table";

export function SyncNotedPanel({ orders, query }: { orders: StoreOrder[]; query: string }) {
  const noted = orders.filter((order) => canNoteDropiNumber(order) && Boolean(normalizeProviderRef(order.providerRef ?? "")));
  const visible = noted.filter((order) => matchesSync(order, query));

  return (
    <section className="mt-5" aria-labelledby="sync-anotados">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Anotados</p>
      <h2 id="sync-anotados" className="mt-0.5 scroll-mt-24 text-base font-bold">
        Número ya anotado ({noted.length})
      </h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">Ábrelos para copiar datos o corregirlo. El total guardado no cambia.</p>
      {visible.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            {query && noted.length > 0 ? "Ningún pedido de esta lista coincide con la búsqueda." : "Todavía no hay un número anotado."}
          </p>
        </div>
      ) : (
        <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
          <SyncHead />
          <ul className="divide-y divide-line">
            {visible.map((order) => (
              <SyncRow key={order.id} order={order} number={order.providerRef ?? ""} cta="Ver" />
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}