"use client";

import { orderGrid } from "@/components/panel/orders-screen-shared";
import { ordersListRowDerived } from "@/components/panel/orders-list-row-derived";
import { OrdersListRowCells } from "@/components/panel/orders-list-row-cells";
import { cx } from "@/lib/cx";
import { orderFocusHref, type CostGuide, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

type Props = { order: StoreOrder; sizeGuides: SizeGuide[]; priceGuides: PriceGuide[]; costGuides: CostGuide[]; canManageOrderMoney: boolean };

export function OrdersListRow({ order, sizeGuides, priceGuides, costGuides, canManageOrderMoney }: Props) {
  const view = ordersListRowDerived(order, sizeGuides, priceGuides, costGuides, canManageOrderMoney);
  return (
    <li>
      <a href={orderFocusHref(order.number)} className={cx("grid items-start gap-3 px-3 py-2 hover:bg-canvas md:gap-4", orderGrid)}>
        <OrdersListRowCells order={order} view={view} />
      </a>
    </li>
  );
}
