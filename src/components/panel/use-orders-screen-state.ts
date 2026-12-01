"use client";

import { usePanelQuery } from "@/components/panel/panel-shell";
import { useOrdersScreenSearched } from "@/components/panel/use-orders-screen-state-searched";
import { useOrdersScreenPeriodShift } from "@/components/panel/use-orders-screen-state-period";
import { useOrdersScreenFilters } from "@/components/panel/use-orders-screen-state-filters";
import type { UseOrdersScreenStateProps } from "@/components/panel/use-orders-screen-state-props";
import { STATUS_SEQUENCE } from "@/lib/demo-data";

export function useOrdersScreenState({ orders, sizeGuides, priceGuides, costGuides, today }: UseOrdersScreenStateProps) {
  const { status, setStatus, span, setSpan, basis, setBasis, spanOrders } = useOrdersScreenFilters(orders, today);
  const query = usePanelQuery().trim().toLocaleLowerCase("es");
  const periodShift = useOrdersScreenPeriodShift(orders, spanOrders, costGuides, span);
  const searched = useOrdersScreenSearched(spanOrders, query, { sizeGuides, priceGuides, costGuides });
  const present = STATUS_SEQUENCE.filter((item) => spanOrders.some((order) => order.status === item));
  const visible = searched.filter((order) => status === "todos" || order.status === status);
  return { status, setStatus, span, setSpan, basis, setBasis, query, spanOrders, periodShift, searched, present, visible };
}
