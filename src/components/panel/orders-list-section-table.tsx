"use client";

import { OrdersListRow } from "@/components/panel/orders-list-row";
import { emptyListMessage, orderGrid } from "@/components/panel/orders-screen-shared";
import { cx } from "@/lib/cx";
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
      <div
        className={cx(
          "hidden items-end gap-4 border-b border-line bg-canvas px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase md:grid",
          orderGrid,
        )}
      >
        <span>Pedido</span>
        <span>Cliente</span>
        <span className="text-right">Total guardado</span>
        <span>Estado</span>
        <span>Abrir</span>
      </div>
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