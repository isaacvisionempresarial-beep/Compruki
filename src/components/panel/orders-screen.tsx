"use client";

import { OrdersScreenIntro, OrdersScreenPeriod } from "@/components/panel/orders-screen-period";
import { OrdersScreenTitleBlock } from "@/components/panel/orders-screen-intro";
import { OrdersScreenBody } from "@/components/panel/orders-screen-body";
import type { OrdersScreenProps } from "@/components/panel/orders-screen-props";
import { useOrdersScreenHashFocus } from "@/components/panel/use-orders-screen-hash";
import { useOrdersScreenState } from "@/components/panel/use-orders-screen-state";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";

export { OrderEditor } from "@/components/panel/order-editor";

export function OrdersScreen({
  orders,
  sizeGuides,
  priceGuides = [],
  costGuides = [],
  canManageOrderMoney = false,
  today,
}: OrdersScreenProps) {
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