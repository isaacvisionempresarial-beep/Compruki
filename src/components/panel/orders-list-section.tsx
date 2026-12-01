"use client";

import { OrdersListSectionFilters } from "@/components/panel/orders-list-section-filters";
import { OrdersListSectionHeading } from "@/components/panel/orders-list-section-heading";
import { OrdersListSectionTable } from "@/components/panel/orders-list-section-table";
import type { OrdersListSectionProps } from "@/components/panel/orders-list-section-props";

export function OrdersListSection({
  span,
  basis,
  status,
  setStatus,
  query,
  searched,
  present,
  visible,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: OrdersListSectionProps) {
  return (
    <section className="mt-5" aria-labelledby="lista-pedidos">
      <OrdersListSectionHeading span={span} basis={basis} />
      <OrdersListSectionFilters
        status={status}
        setStatus={setStatus}
        searched={searched}
        present={present}
      />
      <OrdersListSectionTable
        query={query}
        status={status}
        span={span}
        visible={visible}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </section>
  );
}