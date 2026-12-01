import { orderHistoryGrid } from "@/components/panel/order-editor-shared";
import { OrderEditorHistoryRows } from "@/components/panel/order-editor-history-rows";
import { cx } from "@/lib/cx";
import { storedUtilityCaveat, type StoreOrder } from "@/lib/store-order";

export function OrderEditorHistory({ order }: { order: StoreOrder }) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2" aria-labelledby="pedido-historial">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Registro</p>
      <h2 id="pedido-historial" className="mt-0.5 scroll-mt-24 text-sm font-semibold">
        Historial
      </h2>
      {order.history.length > 0 ? (
        <div className="mt-2 overflow-hidden rounded-[10px] border border-line">
          {storedUtilityCaveat(order) ? (
            <p className="border-b border-line px-3 py-2 text-xs leading-5 text-warning">{storedUtilityCaveat(order)}</p>
          ) : null}
          <div
            className={cx(
              "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
              orderHistoryGrid,
            )}
          >
            <span>Fecha</span>
            <span>Quién</span>
            <span>Cambio</span>
          </div>
          <OrderEditorHistoryRows history={order.history} />
        </div>
      ) : (
        <div className="mt-2 rounded-[10px] border border-line bg-canvas px-3 py-2">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">Todavía no hay movimientos anotados.</p>
        </div>
      )}
    </section>
  );
}
