"use client";

import { OrdersScreenPeriodControls } from "@/components/panel/orders-screen-period-controls";
import type { CloseBasis, OrderSpan, StoreOrder } from "@/lib/store-order";

export { OrdersScreenIntro } from "@/components/panel/orders-screen-period-intro";

type Props = { orders: StoreOrder[]; today: string; span: OrderSpan; setSpan: (span: OrderSpan) => void; basis: CloseBasis; setBasis: (basis: CloseBasis) => void };

export function OrdersScreenPeriod({ orders, today, span, setSpan, basis, setBasis }: Props) {
  return <OrdersScreenPeriodControls orders={orders} today={today} span={span} setSpan={setSpan} basis={basis} setBasis={setBasis} />;
}
