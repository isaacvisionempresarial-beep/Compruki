import { needsClosedDepartment, needsDepartment } from "@/lib/order-edit-gates";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsCaptureDept<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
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
