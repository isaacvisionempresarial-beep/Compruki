import { OrdersAttentionSection } from "@/components/panel/orders-attention-section";
import { DispatchSheet } from "@/components/panel/orders-dispatch-sheet";
import { OrdersListSection } from "@/components/panel/orders-list-section";
import { OrdersScreenEmpty } from "@/components/panel/orders-screen-empty";
import { OrdersSummarySection } from "@/components/panel/orders-summary-section";
import type { OrdersScreenBodyProps } from "@/components/panel/orders-screen-body-props";

export function OrdersScreenBody({
  orders,
  sizeGuides,
  priceGuides,
  costGuides,
  canManageOrderMoney,
  screen,
}: OrdersScreenBodyProps) {
  const guides = { sizeGuides, priceGuides, costGuides, canManageOrderMoney };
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
      <OrdersAttentionSection orders={orders} {...guides} />
      {orders.length === 0 ? (
        <OrdersScreenEmpty />
      ) : (
        <>
          <DispatchSheet
            orders={screen.spanOrders}
            moved={screen.span !== "todo" && screen.basis === "movidos"}
          />
          <OrdersListSection
            span={screen.span}
            basis={screen.basis}
            status={screen.status}
            setStatus={screen.setStatus}
            query={screen.query}
            searched={screen.searched}
            present={screen.present}
            visible={screen.visible}
            {...guides}
          />
        </>
      )}
    </>
  );
}