"use client";

import { useActionState } from "react";
import { type StoreOrder } from "@/lib/store-order";
import { saveReturnReasonAction } from "@/server/store-actions";
import { initialState, MotivoMessagePreview } from "@/components/panel/order-panel-shared";
import { OrderPanelNotesReasonField } from "@/components/panel/order-panel-notes-reason-field";
import { OrderPanelNotesReasonSubmit } from "@/components/panel/order-panel-notes-reason-submit";
import { useOrderPanelNotesReasonState } from "@/components/panel/use-order-panel-notes-reason-state";

export function ReturnReasonForm({ order }: { order: StoreOrder }) {
  const [reasonState, reasonAction, reasonPending] = useActionState(saveReturnReasonAction, initialState);
  const { reason, setReason, next, canSave } = useOrderPanelNotesReasonState(order);

  if (order.status !== "devuelto") return null;

  return (
    <form action={reasonAction} className="grid gap-3 rounded-[10px] border border-line bg-canvas px-3 py-2">
      <input type="hidden" name="orderId" value={order.id} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Devolución</p>
      <OrderPanelNotesReasonField
        orderId={order.id}
        fieldId="motivo-devolucion"
        label="Motivo de la devolución"
        help="Lo ve en su pedido y en el mensaje. Vacío o sin un cambio: el botón queda bloqueado. No cambia el estado ni sale en el texto para Dropi. El total guardado no cambia."
        reason={reason}
        setReason={setReason}
      />
      <MotivoMessagePreview order={order} next={next} canSave={canSave} />
      {reasonState.orderId === order.id && reasonState.error ? (
        <p role="alert" className="text-sm font-semibold text-danger">
          {reasonState.error}
        </p>
      ) : null}
      <OrderPanelNotesReasonSubmit pending={reasonPending} canSave={canSave} />
    </form>
  );
}