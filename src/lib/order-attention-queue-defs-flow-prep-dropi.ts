import { awaitsDropiNumber } from "@/lib/order-dropi-gates";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsFlowPrepDropi<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-numero-dropi",
      title: "Falta el número de Dropi",
      hint: "En un confirmado, sin número no pasa a preparación. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia.",
      short: "número Dropi",
      cta: "Anotar número",
      match: awaitsDropiNumber,
      note: (order) =>
        order.status === "confirmado"
          ? "Sin el número de Dropi no pasa a preparación. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia."
          : "Falta el número de Dropi. Anotarlo no lo envía ni crea el pedido. El total guardado no cambia.",
    },
  ];
}
