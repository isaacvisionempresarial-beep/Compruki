import { buyerNoteQueueNote, needsBuyerNoteReview } from "@/lib/order-flags";
import type { SizeGuide } from "@/lib/order-size";

import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { attentionQueueDefsCaptureDept } from "@/lib/order-attention-queue-defs-capture-dept";
import { attentionQueueDefsCaptureSize } from "@/lib/order-attention-queue-defs-capture-size";

export function attentionQueueDefsCapture<T extends AttentionOrder>(guides: SizeGuide[] = []): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-aviso-comprador", title: "Aviso del comprador",
      hint: "El cliente dejó un texto en el pedido. Léelo y márcalo. No envía mensaje ni cambia el estado. El total guardado no cambia.",
      short: "aviso comprador", cta: "Marqué leído",
      match: needsBuyerNoteReview, note: (order) => buyerNoteQueueNote(order),
    },
    ...attentionQueueDefsCaptureSize<T>(guides),
    ...attentionQueueDefsCaptureDept<T>(),
  ];
}
