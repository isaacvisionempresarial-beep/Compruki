"use client";

import { useActionState } from "react";
import { OrderCrmPanel } from "@/components/panel/order-crm-panel";
import { OrderEditorDelivery } from "@/components/panel/order-editor-delivery";
import { OrderEditorHeaderBar, OrderEditorScopeBanner } from "@/components/panel/order-editor-header";
import {
  OrderEditorDropi,
  OrderEditorHistory,
  OrderEditorNotes,
} from "@/components/panel/order-editor-meta";
import { OrderEditorProducts } from "@/components/panel/order-editor-products";
import { orderEditorInitialState } from "@/components/panel/order-editor-shared";
import { OrderEditorStatus } from "@/components/panel/order-editor-status";
import { OrderEditorTools } from "@/components/panel/order-editor-tools";
import { OrderMessageDraftPanel } from "@/components/panel/order-message-draft-panel";
import { OrderPreparePanel } from "@/components/panel/order-prepare-panel";
import { OrderReadingPanel } from "@/components/panel/order-reading-panel";
import { OrderSupportDraftPanel } from "@/components/panel/order-support-draft-panel";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft";
import type { OrderPreparePack } from "@/server/agent-order-prepare";
import type { OrderReading } from "@/server/agent-order-reading";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import {
  ORDER_DETAIL_SECTION_IDS,
  type CostGuide,
  type PriceGuide,
  type SizeGuide,
  type StoreOrder,
} from "@/lib/store-order";
import type { OrderableProduct } from "@/server/catalog-store";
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
}: {
  order: StoreOrder;
  orders: StoreOrder[];
  products: OrderableProduct[];
  sizeGuides: SizeGuide[];
  priceGuides?: PriceGuide[];
  costGuides: CostGuide[];
  canManageOrderMoney?: boolean;
  orderReading?: OrderReading | null;
  orderReadingEnabled?: boolean;
  orderReadingError?: string | null;
  orderPrepare?: OrderPreparePack | null;
  orderPrepareEnabled?: boolean;
  orderPrepareError?: string | null;
  customerDraft?: CustomerMessageDraft | null;
  customerDraftEnabled?: boolean;
  customerDraftError?: string | null;
  supportDraft?: SupportResolutionDraft | null;
  supportDraftEnabled?: boolean;
  supportDraftError?: string | null;
  followupFlash?: boolean;
  followupError?: string | null;
}) {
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

      <OrderReadingPanel
        orderNumber={order.number}
        reading={orderReading}
        enabled={orderReadingEnabled}
        policyError={orderReadingError}
      />

      <OrderPreparePanel
        orderNumber={order.number}
        pack={orderPrepare}
        enabled={orderPrepareEnabled}
        policyError={orderPrepareError}
      />

      <OrderMessageDraftPanel
        orderNumber={order.number}
        phone={order.phone}
        draft={customerDraft}
        enabled={customerDraftEnabled}
        policyError={customerDraftError}
      />

      <OrderSupportDraftPanel
        orderNumber={order.number}
        phone={order.phone}
        draft={supportDraft}
        enabled={supportDraftEnabled}
        policyError={supportDraftError}
      />

      <OrderCrmPanel
        orderNumber={order.number}
        customerName={order.customerName}
        phone={order.phone}
        flash={followupFlash}
        error={followupError}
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
