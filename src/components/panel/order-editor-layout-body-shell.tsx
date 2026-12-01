"use client";

import { OrderEditorAgentPanels } from "@/components/panel/order-editor-agent-panels";
import { OrderEditorLayoutBody } from "@/components/panel/order-editor-layout-body";
import { OrderEditorTools } from "@/components/panel/order-editor-tools";
import type { OrderEditorLayoutProps } from "@/components/panel/order-editor-layout-props";

export function OrderEditorLayoutBodyShell({
  order,
  orders,
  products,
  sizeGuides,
  priceGuides = [],
  costGuides,
  canManageOrderMoney = false,
  action,
  pending,
  actionError,
  ...agent
}: OrderEditorLayoutProps) {
  return (
    <>
      <OrderEditorAgentPanels order={order} {...agent} />
      <OrderEditorTools
        order={order}
        sizeGuides={sizeGuides}
        canManageOrderMoney={canManageOrderMoney}
        action={action}
        pending={pending}
        error={actionError}
      />
      <OrderEditorLayoutBody
        order={order}
        orders={orders}
        products={products}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
      />
    </>
  );
}