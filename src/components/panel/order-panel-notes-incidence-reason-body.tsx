"use client";

import { OrderPanelNotesIncidenceReasonBodyFields as Fields } from "@/components/panel/order-panel-notes-incidence-reason-body-fields";
import { OrderPanelNotesIncidenceReasonBodyFooter as Footer } from "@/components/panel/order-panel-notes-incidence-reason-body-footer";
import type { OrderPanelNotesIncidenceReasonBodyProps as Props } from "@/components/panel/order-panel-notes-incidence-reason-body-props";

export function OrderPanelNotesIncidenceReasonBody(props: Props) {
  return (
    <>
      <Fields orderId={props.order.id} reason={props.fields.reason} setReason={props.fields.setReason} />
      <Footer {...props} />
    </>
  );
}
