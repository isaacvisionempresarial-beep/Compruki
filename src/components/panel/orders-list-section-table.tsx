"use client";

import { OrdersListRow } from "@/components/panel/orders-list-row";
import { OrdersListSectionTableEmpty } from "@/components/panel/orders-list-section-table-empty";
import { OrdersListSectionTableHeader } from "@/components/panel/orders-list-section-table-header";
import type { OrdersListSectionTableProps } from "@/components/panel/orders-list-section-table-props";

export function OrdersListSectionTable({ query, status, span, visible, sizeGuides, priceGuides, costGuides, canManageOrderMoney }: OrdersListSectionTableProps) {
  if (visible.length === 0) return <OrdersListSectionTableEmpty query={query} status={status} span={span} />;
  return (
    <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
      <OrdersListSectionTableHeader />
      <ul className="divide-y divide-line">
        {visible.map((order) => <OrdersListRow key={order.id} order={order} sizeGuides={sizeGuides} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} />)}
      </ul>
    </div>
  );
}
