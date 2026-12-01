"use client";

import { OrderEditorAgentPanels } from "@/components/panel/order-editor-agent-panels";
import { OrderEditorHeaderBar, OrderEditorScopeBanner } from "@/components/panel/order-editor-header";
import { OrderEditorLayoutBody } from "@/components/panel/order-editor-layout-body";
import type { OrderEditorLayoutProps } from "@/components/panel/order-editor-layout-props";
import { OrderEditorStatus } from "@/components/panel/order-editor-status";
import { OrderEditorTools } from "@/components/panel/order-editor-tools";

export function OrderEditorLayout({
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
    <div className="mx-auto max-w-[1600px] pb-8">
      <OrderEditorScopeBanner canManageOrderMoney={canManageOrderMoney} />
      <OrderEditorHeaderBar order={order} />
      <OrderEditorStatus
        order={order}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
        actionError={actionError}
      />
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
    </div>
  );
}
