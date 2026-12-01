import type { StoreOrder } from "@/lib/store-order";
import { MotivoMessagePreview, type initialState } from "@/components/panel/order-panel-shared";
import { OrderPanelNotesReasonField } from "@/components/panel/order-panel-notes-reason-field";
import { OrderPanelNotesReasonSubmit } from "@/components/panel/order-panel-notes-reason-submit";

type Props = { order: StoreOrder; reason: string; setReason: (value: string) => void; next: Parameters<typeof MotivoMessagePreview>[0]["next"]; canSave: boolean; reasonState: typeof initialState; reasonPending: boolean };

export function OrderPanelNotesReturnReasonFields({ order, reason, setReason, next, canSave, reasonState, reasonPending }: Props) {
  return (
    <>
      <OrderPanelNotesReasonField orderId={order.id} fieldId="motivo-devolucion" label="Motivo de la devolución" reason={reason} setReason={setReason}
        help="Lo ve en su pedido y en el mensaje. Vacío o sin un cambio: el botón queda bloqueado. No cambia el estado ni sale en el texto para Dropi. El total guardado no cambia."
      />
      <MotivoMessagePreview order={order} next={next} canSave={canSave} />
      {reasonState.orderId === order.id && reasonState.error ? <p role="alert" className="text-sm font-semibold text-danger">{reasonState.error}</p> : null}
      <OrderPanelNotesReasonSubmit pending={reasonPending} canSave={canSave} />
    </>
  );
}
