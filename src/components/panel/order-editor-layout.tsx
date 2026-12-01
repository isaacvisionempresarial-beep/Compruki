"use client";

import { OrderEditorHeaderBar, OrderEditorScopeBanner } from "@/components/panel/order-editor-header";
import { OrderEditorLayoutBodyShell } from "@/components/panel/order-editor-layout-body-shell";
import type { OrderEditorLayoutProps } from "@/components/panel/order-editor-layout-props";
import { OrderEditorStatus } from "@/components/panel/order-editor-status";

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
      <OrderEditorLayoutBodyShell
        order={order}
        orders={orders}
        products={products}
        sizeGuides={sizeGuides}
        priceGuides={priceGuides}
        costGuides={costGuides}
        canManageOrderMoney={canManageOrderMoney}
        action={action}
        pending={pending}
        actionError={actionError}
        {...agent}
      />
    </div>
  );
}