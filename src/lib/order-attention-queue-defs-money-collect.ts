import { readyToCollect } from "@/lib/store-order";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";
import { attentionQueueDefsMoneyFreight } from "@/lib/order-attention-queue-defs-money-freight";

export function attentionQueueDefsMoneyCollect<T extends AttentionOrder>(canManageOrderMoney: boolean): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-cobro",
      title: "Falta anotar el recaudo",
      hint: canManageOrderMoney
        ? "Entregados sin la marca de cobro. Marcarla no es un cobro de este sitio. El total guardado no cambia."
        : "Entregados sin la marca de cobro. La marca la guarda el propietario. El total guardado no cambia.",
      short: "recaudo", cta: canManageOrderMoney ? "Marcar cobrado" : "Ver pedido",
      match: readyToCollect,
      note: () =>
        canManageOrderMoney
          ? "Está entregado y el recaudo no está anotado. Marcarlo no es un cobro de este sitio. El total guardado no cambia."
          : "Está entregado y el recaudo no está anotado. Lo marca el propietario. El total guardado no cambia.",
    },
    ...attentionQueueDefsMoneyFreight<T>(canManageOrderMoney),
  ];
}
