import { dispatchQueueNote, readyToDeliver, readyToDispatch } from "@/lib/order-dropi-gates";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsFlowPrepShip<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-despacho", title: "Por anotar despacho", short: "despacho", cta: "Anotar despacho", match: readyToDispatch,
      hint: "Pedidos en preparación. El despacho se anota a mano. El total guardado no cambia.",
      note: (order) => dispatchQueueNote(order),
    },
    {
      id: "cola-entrega", title: "Por marcar entregado", short: "entregado", cta: "Marcar entregado", match: readyToDeliver,
      hint: "Están en transporte. Marcarlos no cobra y el recaudo sigue pendiente. El total guardado no cambia.",
      note: () => "Está en transporte. Marcarlo como entregado no cobra. El recaudo sigue pendiente. El total guardado no cambia.",
    },
  ];
}
