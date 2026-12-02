"use client";

import { OrderMessageDraftPanelToolsNav } from "@/components/panel/order-message-draft-panel-tools-nav";
import { OrderMessageDraftPanelToolsStatus } from "@/components/panel/order-message-draft-panel-tools-status";
import type { OrderMessageDraftPanelToolsProps } from "@/components/panel/order-message-draft-panel-tools-props";

export function OrderMessageDraftPanelTools(props: OrderMessageDraftPanelToolsProps) {
  return (
    <>
      <OrderMessageDraftPanelToolsNav {...props} />
      <OrderMessageDraftPanelToolsStatus copied={props.copied} waHref={props.waHref} />
    </>
  );
}
