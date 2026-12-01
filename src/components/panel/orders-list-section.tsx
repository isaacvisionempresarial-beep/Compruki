"use client";

import { OrdersListSectionFilters } from "@/components/panel/orders-list-section-filters";
import { OrdersListSectionHeading } from "@/components/panel/orders-list-section-heading";
import { OrdersListSectionTable } from "@/components/panel/orders-list-section-table";
import { type OrderStatus } from "@/lib/demo-data";
import {
  type CloseBasis,
  type CostGuide,
  type OrderSpan,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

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
}: {
  span: OrderSpan;
  basis: CloseBasis;
  status: OrderStatus | "todos";
  setStatus: (next: OrderStatus | "todos") => void;
  query: string;
  searched: StoreOrder[];
  present: OrderStatus[];
  visible: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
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
