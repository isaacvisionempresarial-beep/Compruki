"use client";

import { useActionState } from "react";
import { OrderEditorLayout } from "@/components/panel/order-editor-layout";
import type { OrderEditorProps } from "@/components/panel/order-editor-screen-props";
import { orderEditorInitialState } from "@/components/panel/order-editor-shared";
import { usePanelSectionHash } from "@/lib/use-panel-section-hash";
import { ORDER_DETAIL_SECTION_IDS } from "@/lib/store-order";
import { updateOrderAction } from "@/server/store-actions";

export function OrderEditor(props: OrderEditorProps) {
  const [state, action, pending] = useActionState(updateOrderAction, orderEditorInitialState);
  usePanelSectionHash(ORDER_DETAIL_SECTION_IDS);

  return (
    <OrderEditorLayout
      {...props}
      action={action}
      pending={pending}
      actionError={state.orderId === props.order.id ? state.error : null}
    />
  );
}
