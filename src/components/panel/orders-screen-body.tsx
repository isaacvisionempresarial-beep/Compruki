import { OrdersAttentionSection } from "@/components/panel/orders-attention-section";
import { OrdersScreenEmpty } from "@/components/panel/orders-screen-empty";
import { OrdersScreenBodyList } from "@/components/panel/orders-screen-body-list";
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
        <OrdersScreenBodyList screen={screen} guides={guides} />
      )}
    </>
  );
}