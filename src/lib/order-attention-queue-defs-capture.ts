import { buyerNoteQueueNote, needsBuyerNoteReview } from "@/lib/order-flags";
import {
  confirmQueueNote,
  missingSizeQueueNote,
  needsSize,
  readyToConfirm,
  type SizeGuide,
} from "@/lib/order-size";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { attentionQueueDefsCaptureDept } from "@/lib/order-attention-queue-defs-capture-dept";

export function attentionQueueDefsCapture<T extends AttentionOrder>(
  guides: SizeGuide[] = [],
): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-aviso-comprador",
      title: "Aviso del comprador",
      hint: "El cliente dejó un texto en el pedido. Léelo y márcalo. No envía mensaje ni cambia el estado. El total guardado no cambia.",
      short: "aviso comprador",
      cta: "Marqué leído",
      match: needsBuyerNoteReview,
      note: (order) => buyerNoteQueueNote(order),
    },
    {
      id: "cola-confirmar",
      title: "Se pueden confirmar",
      hint: "Pendientes listos para confirmar. Puede faltar departamento o costo; no bloquean la confirmación. El total guardado no cambia.",
      short: "confirmar",
      cta: "Confirmar",
      match: (order) => readyToConfirm(order, guides),
      note: (order) => confirmQueueNote(order, guides) || "Listo para confirmar.",
    },
    {
      id: "cola-talla",
      title: "Falta la talla o el tamaño",
      hint: "Pendientes que no se confirman hasta anotar la talla o el tamaño. El total guardado no cambia.",
      short: "talla",
      cta: "Anotar talla",
      match: (order) => needsSize(order, guides),
      note: (order) => missingSizeQueueNote(order, guides),
    },
    ...attentionQueueDefsCaptureDept<T>(),
  ];
}
