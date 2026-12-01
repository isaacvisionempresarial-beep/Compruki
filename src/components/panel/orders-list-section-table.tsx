"use client";

import { OrdersListRow } from "@/components/panel/orders-list-row";
import { emptyListMessage } from "@/components/panel/orders-screen-shared";
import { OrdersListSectionTableHeader } from "@/components/panel/orders-list-section-table-header";
import type { OrderStatus } from "@/lib/demo-data";
import type { CostGuide, OrderSpan, PriceGuide, SizeGuide, StoreOrder } from "@/lib/store-order";

export function OrdersListSectionTable({
  query,
  status,
  span,
  visible,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  query: string;
  status: OrderStatus | "todos";
  span: OrderSpan;
  visible: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  if (visible.length === 0) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">{emptyListMessage(query, status, span)}</p>
      </div>
    );
  }

  return (
    <div className="elevate-1 mt-3 overflow-hidden rounded-[14px] border border-line bg-card">
      <OrdersListSectionTableHeader />
      <ul className="divide-y divide-line">
        {visible.map((order) => (
          <OrdersListRow
            key={order.id}
            order={order}
            sizeGuides={sizeGuides}
            priceGuides={priceGuides}
            costGuides={costGuides}
            canManageOrderMoney={canManageOrderMoney}
          />
        ))}
      </ul>
    </div>
  );
}
