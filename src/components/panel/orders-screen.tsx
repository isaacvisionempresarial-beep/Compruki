"use client";

import { OrdersAttentionSection } from "@/components/panel/orders-attention-section";
import { DispatchSheet } from "@/components/panel/orders-dispatch-sheet";
import { OrdersListSection } from "@/components/panel/orders-list-section";
import { OrdersScreenIntro, OrdersScreenPeriod } from "@/components/panel/orders-screen-period";
import { OrdersScreenEmpty } from "@/components/panel/orders-screen-empty";
import { OrdersScreenTitleBlock } from "@/components/panel/orders-screen-intro";
import { OrdersSummarySection } from "@/components/panel/orders-summary-section";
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

      <OrdersSummarySection
        spanOrders={screen.spanOrders}
        orders={orders}
        span={screen.span}
        basis={screen.basis}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        periodShift={screen.periodShift}
      />

      <OrdersAttentionSection
        orders={orders}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />

      {orders.length === 0 ? (
        <OrdersScreenEmpty />
      ) : (
        <>
          <DispatchSheet orders={screen.spanOrders} moved={screen.span !== "todo" && screen.basis === "movidos"} />
          <OrdersListSection
            span={screen.span}
            basis={screen.basis}
            status={screen.status}
            setStatus={screen.setStatus}
            query={screen.query}
            searched={screen.searched}
            present={screen.present}
            visible={screen.visible}
            sizeGuides={sizeGuides}
            priceGuides={priceGuides}
            costGuides={costGuides}
            canManageOrderMoney={canManageOrderMoney}
          />
        </>
      )}
    </div>
  );
}