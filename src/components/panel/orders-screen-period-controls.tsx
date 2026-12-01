import { ORDER_SPANS, StatusFilter } from "@/components/panel/orders-screen-shared";
import { ordersInSpan, type CloseBasis, type OrderSpan, type StoreOrder } from "@/lib/store-order";

export function OrdersScreenPeriodControls({
  orders,
  today,
  span,
  setSpan,
  basis,
  setBasis,
}: {
  orders: StoreOrder[];
  today: string;
  span: OrderSpan;
  setSpan: (span: OrderSpan) => void;
  basis: CloseBasis;
  setBasis: (basis: CloseBasis) => void;
}) {
  return (
    <div className="elevate-1 mt-3 grid items-stretch gap-4 rounded-[14px] border border-line bg-card px-3 py-3 sm:grid-cols-2 sm:gap-x-6">
      <div className="flex min-w-0 flex-col">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Período</p>
        <p className="mt-0.5 text-xs leading-5 text-muted">
          Cambia las cifras y la lista. Por atender no se recorta.
        </p>
        <div
          className="mt-3 flex flex-wrap gap-2 sm:mt-auto sm:pt-3"
          role="radiogroup"
          aria-label="Período de las cifras y la lista"
        >
          {ORDER_SPANS.map((item) => (
            <StatusFilter
              key={item.id}
              label={item.label}
              count={ordersInSpan(orders, item.id, today, basis).length}
              selected={span === item.id}
              onSelect={() => setSpan(item.id)}
            />
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Fecha</p>
        <p className="mt-0.5 text-xs leading-5 text-muted">
          {span === "todo"
            ? "Con todos los pedidos no hace falta elegir fecha. El total guardado no cambia."
            : basis === "movidos"
              ? "Movidos mira el historial del pedido. El total guardado no es el dinero de ese día."
              : "Creados mira solo la fecha en que entró el pedido."}
        </p>
        {span === "todo" ? (
          <p className="mt-3 text-sm font-semibold sm:mt-auto sm:pt-3">Todos los pedidos</p>
        ) : (
          <div
            className="mt-3 flex flex-wrap gap-2 sm:mt-auto sm:pt-3"
            role="radiogroup"
            aria-label="Qué fecha usa el período"
          >
            <StatusFilter
              label="Creados"
              count={ordersInSpan(orders, span, today, "creados").length}
              selected={basis === "creados"}
              onSelect={() => setBasis("creados")}
            />
            <StatusFilter
              label="Movidos"
              count={ordersInSpan(orders, span, today, "movidos").length}
              selected={basis === "movidos"}
              onSelect={() => setBasis("movidos")}
            />
          </div>
        )}
      </div>
    </div>
  );
}
