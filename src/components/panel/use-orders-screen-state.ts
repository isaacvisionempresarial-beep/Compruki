"use client";

import { useMemo, useState } from "react";
import { matchesOrder } from "@/components/panel/orders-screen-shared";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { STATUS_SEQUENCE, type OrderStatus } from "@/lib/demo-data";
import {
  periodCostShiftNote,
  ordersInSpan,
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function useOrdersScreenState({
  orders,
  sizeGuides,
  priceGuides,
  costGuides,
  today,
}: {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  today: string;
}) {
  const [status, setStatus] = useState<OrderStatus | "todos">("todos");
  const [span, setSpan] = useState<OrderSpan>("todo");
  const [basis, setBasis] = useState<CloseBasis>("creados");
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const spanOrders = useMemo(
    () => ordersInSpan(orders, span, today, basis),
    [orders, span, today, basis],
  );
  const periodShift = useMemo(() => {
    const seen = new Set(spanOrders.map((order) => order.number));
    return periodCostShiftNote(
      spanOrders,
      costGuides,
      span === "todo" ? "" : "este período",
      span === "todo" ? [] : orders.filter((order) => !seen.has(order.number)),
    );
  }, [costGuides, orders, span, spanOrders]);
  const searched = useMemo(
    () =>
      spanOrders.filter((order) => matchesOrder(order, query, sizeGuides, priceGuides, costGuides)),
    [spanOrders, query, sizeGuides, priceGuides, costGuides],
  );
  const present = STATUS_SEQUENCE.filter((item) => spanOrders.some((order) => order.status === item));
  const visible = searched.filter((order) => status === "todos" || order.status === status);

  return {
    status,
    setStatus,
    span,
    setSpan,
    basis,
    setBasis,
    query,
    spanOrders,
    periodShift,
    searched,
    present,
    visible,
  };
}