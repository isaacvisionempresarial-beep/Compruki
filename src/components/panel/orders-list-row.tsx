"use client";

import { orderGrid } from "@/components/panel/orders-screen-shared";
import { ordersListRowDerived } from "@/components/panel/orders-list-row-derived";
import { OrdersListRowMeta } from "@/components/panel/orders-list-row-meta";
import { OrdersListRowNotes } from "@/components/panel/orders-list-row-notes";
import { cx } from "@/lib/cx";
import { formatDay } from "@/lib/format";
import {
  orderFocusHref,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";

export function OrdersListRow({
  order,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
}: {
  order: StoreOrder;
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
}) {
  const { notes, drift, costNote, copyNote, hold } = ordersListRowDerived(
    order,
    sizeGuides,
    priceGuides,
    costGuides,
    canManageOrderMoney,
  );

  return (
    <li>
      <a
        href={orderFocusHref(order.number)}
        className={cx("grid items-start gap-3 px-3 py-2 hover:bg-canvas md:gap-4", orderGrid)}
      >
        <span>
          <span className="text-sm font-bold">{order.number}</span>
          <span className="mt-1 block text-xs text-muted">{formatDay(order.createdAt.slice(0, 10))}</span>
        </span>
        <OrdersListRowNotes
          customerName={order.customerName}
          city={order.city}
          department={order.department ?? ""}
          notes={notes}
          drift={drift}
          costNote={costNote}
          copyNote={copyNote}
          hold={hold}
        />
        <OrdersListRowMeta order={order} />
      </a>
    </li>
  );
}