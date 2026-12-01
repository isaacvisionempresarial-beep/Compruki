import { ORDER_SPANS, StatusFilter } from "@/components/panel/orders-screen-shared";
import type { OrdersScreenPeriodControlsProps } from "@/components/panel/orders-screen-period-controls-props";
import { ordersInSpan } from "@/lib/store-order";

export function OrdersScreenPeriodControlsSpan({
  orders,
  today,
  span,
  setSpan,
  basis,
}: Omit<OrdersScreenPeriodControlsProps, "setBasis">) {
  return (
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
  );
}
