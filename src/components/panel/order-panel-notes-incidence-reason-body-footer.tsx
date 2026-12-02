"use client";

import { MotivoMessagePreview } from "@/components/panel/order-panel-shared";
import { OrderPanelNotesReasonSubmit } from "@/components/panel/order-panel-notes-reason-submit";
import type { OrderPanelNotesIncidenceReasonBodyProps as Props } from "@/components/panel/order-panel-notes-incidence-reason-body-props";

export function OrderPanelNotesIncidenceReasonBodyFooter({ order, reasonState, reasonPending, fields: { next, canSave } }: Props) {
  return (
    <>
      <MotivoMessagePreview order={order} next={next} canSave={canSave} />
      {reasonState.orderId === order.id && reasonState.error ? <p role="alert" className="text-sm font-semibold text-danger">{reasonState.error}</p> : null}
      <OrderPanelNotesReasonSubmit pending={reasonPending} canSave={canSave} />
    </>
  );
}
