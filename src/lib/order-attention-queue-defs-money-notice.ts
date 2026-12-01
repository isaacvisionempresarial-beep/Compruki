import { needsLateDropiNumber } from "@/lib/order-dropi-gates";
import { needsCustomerNotice } from "@/lib/order-flags";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsMoneyNotice<T extends AttentionOrder>(): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-aviso",
      title: "Falta avisarle al cliente",
      hint: "El estado ya cambió y todavía no marcaste que le avisaste. Esa marca no envía el mensaje. El total guardado no cambia.",
      short: "aviso al cliente",
      cta: "Marcar aviso",
      match: needsCustomerNotice,
      note: () => "Falta avisarle. El mensaje está en la ficha. El total guardado no cambia.",
    },
    {
      id: "cola-numero-cerrado",
      title: "Falta el número en un pedido ya cerrado",
      hint: "Incidencia, entregado o devuelto. Anotarlo no resuelve, no crea otro pedido y no lo envía. El total guardado no cambia.",
      short: "número Dropi",
      cta: "Anotar número",
      match: needsLateDropiNumber,
      note: () => "Falta el número de Dropi. Anotarlo no crea otro pedido ni lo envía. El total guardado no cambia.",
    },
  ];
}