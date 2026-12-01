"use client";

import { OrdersScreenIntro, OrdersScreenPeriod } from "@/components/panel/orders-screen-period";
import { OrdersScreenTitleBlock } from "@/components/panel/orders-screen-intro";
import { OrdersScreenBody } from "@/components/panel/orders-screen-body";
import { useOrdersScreenHashFocus } from "@/components/panel/use-orders-screen-hash";
import { useOrdersScreenState } from "@/components/panel/use-orders-screen-state";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import { type CostGuide, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

export { OrderEditor } from "@/components/panel/order-editor";

export function OrdersScreen({
  orders,
  sizeGuides,
  priceGuides = [],
  costGuides = [],
  canManageOrderMoney = false,
  today,
}: {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides?: CostGuide[];
  canManageOrderMoney?: boolean;
  today: string;
}) {
  const screen = useOrdersScreenState({ orders, sizeGuides, priceGuides, costGuides, today });

  useOrdersScreenHashFocus();
  usePanelSectionHash(["por-atender"]);

  return (
    <div className="mx-auto max-w-[1600px] pb-8">
      <OrdersScreenTitleBlock />
      <OrdersScreenIntro span={screen.span} basis={screen.basis} />
      <OrdersScreenPeriod
        orders={orders}
        today={today}
        span={screen.span}
        setSpan={screen.setSpan}
        basis={screen.basis}
        setBasis={screen.setBasis}
      />
      <OrdersScreenBody
        orders={orders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
        screen={screen}
      />
    </div>
  );
}
