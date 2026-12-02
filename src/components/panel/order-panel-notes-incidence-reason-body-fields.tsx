"use client";

import { OrderPanelNotesReasonField } from "@/components/panel/order-panel-notes-reason-field";

const help = "Lo ve en su pedido y en el mensaje. Vacío o sin un cambio: el botón queda bloqueado. Sin este motivo no se resuelve. Anotarlo no la resuelve ni sale en el texto para Dropi. El total guardado no cambia.";

export function OrderPanelNotesIncidenceReasonBodyFields({ orderId, reason, setReason }: { orderId: string; reason: string; setReason: (value: string) => void }) {
  return (
    <>
      <input type="hidden" name="orderId" value={orderId} /><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Incidencia</p>
      <OrderPanelNotesReasonField orderId={orderId} fieldId="motivo-incidencia" label="Motivo de la incidencia" help={help} reason={reason} setReason={setReason} />
    </>
  );
}
