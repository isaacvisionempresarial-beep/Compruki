import { DispatchSheet } from "@/components/panel/orders-dispatch-sheet";
import { OrdersListSection } from "@/components/panel/orders-list-section";
import type { OrdersScreenBodyProps } from "@/components/panel/orders-screen-body-props";

type OrdersScreenBodyGuides = Pick<
  OrdersScreenBodyProps,
  "sizeGuides" | "priceGuides" | "costGuides" | "canManageOrderMoney"
>;

export function OrdersScreenBodyList({
  screen,
  guides,
}: {
  screen: OrdersScreenBodyProps["screen"];
  guides: OrdersScreenBodyGuides;
}) {
  return (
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
  );
}