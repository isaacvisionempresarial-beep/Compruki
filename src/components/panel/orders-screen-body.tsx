import { OrdersAttentionSection } from "@/components/panel/orders-attention-section";
import { DispatchSheet } from "@/components/panel/orders-dispatch-sheet";
import { OrdersListSection } from "@/components/panel/orders-list-section";
import { OrdersScreenEmpty } from "@/components/panel/orders-screen-empty";
import { OrdersSummarySection } from "@/components/panel/orders-summary-section";
import type { useOrdersScreenState } from "@/components/panel/use-orders-screen-state";
import { type CostGuide, type PriceGuide, type SizeGuide, type StoreOrder } from "@/lib/store-order";

type OrdersScreenState = ReturnType<typeof useOrdersScreenState>;

export function OrdersScreenBody({
  orders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  screen,
}: {
  orders: StoreOrder[];
  sizeGuides: SizeGuide[];
  priceGuides: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney: boolean;
  screen: OrdersScreenState;
}) {
  return (
    <>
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
    </>
  );
}
