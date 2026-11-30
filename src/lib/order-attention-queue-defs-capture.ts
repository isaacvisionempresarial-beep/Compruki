import { needsClosedDepartment, needsDepartment } from "@/lib/order-edit-gates";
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
    {
      id: "cola-departamento",
      title: "Falta el departamento",
      hint: "Pedidos que todavía se pueden corregir y no tienen departamento. El total guardado no cambia.",
      short: "departamento",
      cta: "Anotar departamento",
      match: needsDepartment,
      note: () => "Falta el departamento. El total guardado no cambia.",
    },
    {
      id: "cola-departamento-cerrado",
      title: "Falta el departamento y la entrega ya no se corrige",
      hint: "Están en transporte, entregados o devueltos. Anotar el departamento no cambia el estado ni el cobro. El total guardado no cambia.",
      short: "departamento cerrado",
      cta: "Anotar departamento",
      match: needsClosedDepartment,
      note: () => "Falta el departamento. La entrega ya no se corrige. El total guardado no cambia.",
    },
  ];
}