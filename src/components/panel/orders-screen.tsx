"use client";

import { OrdersScreenContent } from "@/components/panel/orders-screen-content";
import type { OrdersScreenProps } from "@/components/panel/orders-screen-props";
import { useOrdersScreenHashFocus } from "@/components/panel/use-orders-screen-hash";
import { useOrdersScreenState } from "@/components/panel/use-orders-screen-state";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";

export { OrderEditor } from "@/components/panel/order-editor";

export function OrdersScreen({ orders, sizeGuides, priceGuides = [], costGuides = [], canManageOrderMoney = false, today }: OrdersScreenProps) {
  const screen = useOrdersScreenState({ orders, sizeGuides, priceGuides, costGuides, today });
  useOrdersScreenHashFocus(); usePanelSectionHash(["por-atender"]);
  return <OrdersScreenContent orders={orders} sizeGuides={sizeGuides} priceGuides={priceGuides} costGuides={costGuides} canManageOrderMoney={canManageOrderMoney} screen={screen} today={today} />;
}
