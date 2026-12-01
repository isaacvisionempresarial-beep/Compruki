"use client";

import { useActionState } from "react";
import { type StoreOrder } from "@/lib/store-order";
import { saveReturnReasonAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { OrderPanelNotesReturnReasonFields } from "@/components/panel/order-panel-notes-return-reason-fields";
import { useOrderPanelNotesReasonState } from "@/components/panel/use-order-panel-notes-reason-state";

export function ReturnReasonForm({ order }: { order: StoreOrder }) {
  const [reasonState, reasonAction, reasonPending] = useActionState(saveReturnReasonAction, initialState);
  const { reason, setReason, next, canSave } = useOrderPanelNotesReasonState(order);

  if (order.status !== "devuelto") return null;

  return (
    <form action={reasonAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} /><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Devolución</p>
      <OrderPanelNotesReturnReasonFields order={order} reason={reason} setReason={setReason} next={next} canSave={canSave} reasonState={reasonState} reasonPending={reasonPending} />
    </form>
  );
}
