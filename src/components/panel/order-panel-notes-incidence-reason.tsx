"use client";

import { useActionState } from "react";
import { type StoreOrder } from "@/lib/store-order";
import { saveIncidenceReasonAction } from "@/server/store-actions";
import { initialState } from "@/components/panel/order-panel-shared";
import { OrderPanelNotesIncidenceReasonBody } from "@/components/panel/order-panel-notes-incidence-reason-body";
import { useOrderPanelNotesReasonState } from "@/components/panel/use-order-panel-notes-reason-state";

export function IncidenceReasonForm({ order }: { order: StoreOrder }) {
  const [reasonState, reasonAction, reasonPending] = useActionState(saveIncidenceReasonAction, initialState);
  const fields = useOrderPanelNotesReasonState(order);
  if (order.status !== "incidencia") return null;
  return (
    <form action={reasonAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <OrderPanelNotesIncidenceReasonBody order={order} reasonState={reasonState} reasonPending={reasonPending} fields={fields} />
    </form>
  );
}
