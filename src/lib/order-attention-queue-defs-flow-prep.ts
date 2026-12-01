import { attentionQueueDefsFlowPrepShip } from "@/lib/order-attention-queue-defs-flow-prep-ship";
import { attentionQueueDefsFlowPrepDropi } from "@/lib/order-attention-queue-defs-flow-prep-dropi";
import { prepareQueueNote, readyToPrepare } from "@/lib/order-dropi-gates";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsFlowPrep<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-preparacion",
      title: "Listos para preparación",
      hint: "Confirmados con número de Dropi anotado. Abre el paquete AG-06 o pásalos a preparación a mano. No los envía. El total guardado no cambia.",
      short: "preparación", cta: "Preparar paquete",
      match: readyToPrepare,
      note: (order) => prepareQueueNote(order),
    },
    ...attentionQueueDefsFlowPrepShip<T>(),
    ...attentionQueueDefsFlowPrepDropi<T>(),
  ];
}
