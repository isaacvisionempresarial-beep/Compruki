"use client";

import Link from "next/link";
import { useActionState } from "react";
import { OrderCrmPanel } from "@/components/panel/order-crm-panel";
import { OrderEditorDelivery } from "@/components/panel/order-editor-delivery";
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
import { CollectedPill, StatusPill } from "@/components/panel/status-pill";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft";
import type { OrderPreparePack } from "@/server/agent-order-prepare";
import type { OrderReading } from "@/server/agent-order-reading";
import type { SupportResolutionDraft } from "@/server/agent-support-draft";
import { formatDay } from "@/lib/format";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import {
  canNoteDropiNumber,
  ORDER_DETAIL_SECTION_IDS,
  syncFocusHref,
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
      {!canManageOrderMoney ? (
        <section className="elevate-1 mb-3 rounded-[14px] border border-line bg-card px-3 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Alcance</p>
          <p className="mt-1 text-sm text-muted">
            Solo el propietario anota el flete, el recaudo, copia el costo de la ficha, cambia cantidades o productos y
            marca o quita el cobro. Puedes seguir el estado, la entrega, la talla o el tamaño y el aviso al cliente.
          </p>
        </section>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda</p>
          <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">{order.number}</h1>
          <p className="mt-1 text-xs text-muted">
            {formatDay(order.createdAt.slice(0, 10))} · {order.customerName} · {order.city}
            {order.department ? ` · ${order.department}` : ""}. El total guardado no cambia.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusPill status={order.status} />
            {order.collected ? <CollectedPill /> : null}
          </div>
        </div>
        <div className="shrink-0">
          <nav aria-label="Vista" className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vista</span>
            <Link
              href="/panel/pedidos"
              className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
            >
              Volver a pedidos
            </Link>
            {canNoteDropiNumber(order) ? (
              <Link
                href={syncFocusHref(order.number)}
                className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold hover:bg-subtle"
              >
                Sincronización
              </Link>
            ) : null}
          </nav>
        </div>
      </div>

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
