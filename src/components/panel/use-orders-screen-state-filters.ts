"use client";

import { useMemo, useState } from "react";
import type { OrderStatus } from "@/lib/demo-data";
import { ordersInSpan, type CloseBasis, type OrderSpan, type StoreOrder } from "@/lib/store-order";

export function useOrdersScreenFilters(orders: StoreOrder[], today: string) {
  const [status, setStatus] = useState<OrderStatus | "todos">("todos");
  const [span, setSpan] = useState<OrderSpan>("todo");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const spanOrders = useMemo(() => ordersInSpan(orders, span, today, basis), [orders, span, today, basis]);
  return { status, setStatus, span, setSpan, basis, setBasis, spanOrders };
}
