"use client";

import { useActionState } from "react";
import { OrderEditorDelivery } from "@/components/panel/order-editor-delivery";
import { OrderEditorAgentPanels } from "@/components/panel/order-editor-agent-panels";
import { OrderEditorHeaderBar, OrderEditorScopeBanner } from "@/components/panel/order-editor-header";
import { OrderEditorDropi, OrderEditorHistory, OrderEditorNotes } from "@/components/panel/order-editor-meta";
import { OrderEditorProducts } from "@/components/panel/order-editor-products";
import type { OrderEditorProps } from "@/components/panel/order-editor-screen-props";
import { orderEditorInitialState } from "@/components/panel/order-editor-shared";
import { OrderEditorStatus } from "@/components/panel/order-editor-status";
import { OrderEditorTools } from "@/components/panel/order-editor-tools";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import { ORDER_DETAIL_SECTION_IDS } from "@/lib/store-order";
import { updateOrderAction } from "@/server/store-actions";

export function OrderEditor({
  order,
  orders,
  products,
  sizeGuides,
  priceGuides = [],
  costGuides,
  canManageOrderMoney = false,
  orderReading = null,
  orderReadingEnabled = true,
  orderReadingError = null,
  orderPrepare = null,
  orderPrepareEnabled = true,
  orderPrepareError = null,
  customerDraft = null,
  customerDraftEnabled = true,
  customerDraftError = null,
  supportDraft = null,
  supportDraftEnabled = true,
  supportDraftError = null,
  followupFlash = false,
  followupError = null,
}: OrderEditorProps) {
  const [state, action, pending] = useActionState(updateOrderAction, orderEditorInitialState);
  usePanelSectionHash(ORDER_DETAIL_SECTION_IDS);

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
        actionError={state.orderId === order.id ? state.error : null}
      />

      <OrderEditorAgentPanels
        order={order}
        orderReading={orderReading}
        orderReadingEnabled={orderReadingEnabled}
        orderReadingError={orderReadingError}
        orderPrepare={orderPrepare}
        orderPrepareEnabled={orderPrepareEnabled}
        orderPrepareError={orderPrepareError}
        customerDraft={customerDraft}
        customerDraftEnabled={customerDraftEnabled}
        customerDraftError={customerDraftError}
        supportDraft={supportDraft}
        supportDraftEnabled={supportDraftEnabled}
        supportDraftError={supportDraftError}
        followupFlash={followupFlash}
        followupError={followupError}
      />

      <OrderEditorTools
        order={order}
        sizeGuides={sizeGuides}
        canManageOrderMoney={canManageOrderMoney}
        action={action}
        pending={pending}
        error={state.orderId === order.id ? state.error : null}
      />

      <div className="mt-3 grid items-start gap-3 lg:grid-cols-2">
        <OrderEditorProducts
          order={order}
          products={products}
          priceGuides={priceGuides}
          costGuides={costGuides}
          canManageOrderMoney={canManageOrderMoney}
        />
        <OrderEditorDelivery order={order} orders={orders} />
      </div>

      <OrderEditorDropi order={order} />
      <OrderEditorNotes order={order} />
      <OrderEditorHistory order={order} />
    </div>
  );
}