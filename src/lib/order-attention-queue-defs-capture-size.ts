import { confirmQueueNote, missingSizeQueueNote, needsSize, readyToConfirm, type SizeGuide } from "@/lib/order-size";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsCaptureSize<T extends AttentionOrder>(guides: SizeGuide[] = []): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-confirmar", title: "Se pueden confirmar",
      hint: "Pendientes listos para confirmar. Puede faltar departamento o costo; no bloquean la confirmación. El total guardado no cambia.",
      short: "confirmar", cta: "Confirmar",
      match: (order) => readyToConfirm(order, guides),
      note: (order) => confirmQueueNote(order, guides) || "Listo para confirmar.",
    },
    {
      id: "cola-talla", title: "Falta la talla o el tamaño",
      hint: "Pendientes que no se confirman hasta anotar la talla o el tamaño. El total guardado no cambia.",
      short: "talla", cta: "Anotar talla",
      match: (order) => needsSize(order, guides), note: (order) => missingSizeQueueNote(order, guides),
    },
  ];
}
