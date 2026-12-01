"use client";

import { CloseSheet } from "@/components/panel/close-sheet";
import type { ProfitabilityResultsPanelTableProps } from "@/components/panel/profitability-results-panel-table-props";

type Props = Pick<ProfitabilityResultsPanelTableProps, "spanOrders" | "orders" | "storePeriod" | "basis" | "guides" | "priceGuides" | "costGuides">;

export function ProfitabilityResultsPanelTableSheet({ spanOrders, orders, storePeriod, basis, guides, priceGuides, costGuides }: Props) {
  return (
    <CloseSheet orders={spanOrders} rest={orders.filter((order) => !spanOrders.some((shown) => shown.number === order.number))} period={storePeriod} basis={basis}
      guides={guides} priceGuides={priceGuides} costGuides={costGuides} fieldId="cierre-resultados" />
  );
}
