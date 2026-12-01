import { OrdersScreenPeriodControlsDate } from "@/components/panel/orders-screen-period-controls-date";
import { OrdersScreenPeriodControlsSpan } from "@/components/panel/orders-screen-period-controls-span";
import type { OrdersScreenPeriodControlsProps } from "@/components/panel/orders-screen-period-controls-props";

export function OrdersScreenPeriodControls({
  orders,
  today,
  span,
  setSpan,
  basis,
  setBasis,
}: OrdersScreenPeriodControlsProps) {
  return (
    <div className="elevate-1 mt-3 grid items-stretch gap-4 rounded-[14px] border border-line bg-card px-3 py-3 sm:grid-cols-2 sm:gap-x-6">
      <OrdersScreenPeriodControlsSpan
        orders={orders}
        today={today}
        span={span}
        setSpan={setSpan}
        basis={basis}
      />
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
