import { StatusFilter } from "@/components/panel/orders-screen-shared";
import { ordersInSpan, type CloseBasis, type OrderSpan, type StoreOrder } from "@/lib/store-order";

export function OrdersScreenPeriodControlsDate({
  orders,
  today,
  span,
  basis,
  setBasis,
}: {
  orders: StoreOrder[];
  today: string;
  span: OrderSpan;
  basis: CloseBasis;
  setBasis: (basis: CloseBasis) => void;
}) {
  return (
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
  );
}
