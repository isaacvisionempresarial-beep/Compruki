import { OrderEditorHistoryEmpty } from "@/components/panel/order-editor-history-empty";
import { OrderEditorHistoryHead } from "@/components/panel/order-editor-history-head";
import { OrderEditorHistoryRows } from "@/components/panel/order-editor-history-rows";
import { storedUtilityCaveat, type StoreOrder } from "@/lib/store-order";

export function OrderEditorHistory({ order }: { order: StoreOrder }) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-historial">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Registro</p>
      <h2 id="pedido-historial" className="mt-0.5 scroll-mt-24 text-sm font-semibold">Historial</h2>
      {order.history.length > 0 ? (
        <div className="mt-2 overflow-hidden rounded-[10px] border border-line">
          {storedUtilityCaveat(order) ? (<p className="border-b border-line px-3 py-2 text-xs leading-5 text-warning">{storedUtilityCaveat(order)}</p>) : null}
          <OrderEditorHistoryHead />
          <OrderEditorHistoryRows history={order.history} />
        </div>
      ) : <OrderEditorHistoryEmpty />}
    </section>
  );
}
