import { ORDER_SPANS, StatusFilter } from "@/components/panel/orders-screen-shared";
import { OrdersScreenPeriodControlsDate } from "@/components/panel/orders-screen-period-controls-date";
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
      <OrdersScreenPeriodControlsDate
        orders={orders}
        today={today}
        span={span}
        basis={basis}
        setBasis={setBasis}
      />
    </div>
  );
}
