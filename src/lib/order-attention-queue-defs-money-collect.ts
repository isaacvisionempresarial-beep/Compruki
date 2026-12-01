import { needsReturnFreight, readyToCollect } from "@/lib/store-order";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsMoneyCollect<T extends AttentionOrder>(
  canManageOrderMoney: boolean,
): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-cobro",
      title: "Falta anotar el recaudo",
      hint: canManageOrderMoney
        ? "Entregados sin la marca de cobro. Marcarla no es un cobro de este sitio. El total guardado no cambia."
        : "Entregados sin la marca de cobro. La marca la guarda el propietario. El total guardado no cambia.",
      short: "recaudo",
      cta: canManageOrderMoney ? "Marcar cobrado" : "Ver pedido",
      match: readyToCollect,
      note: () =>
        canManageOrderMoney
          ? "Está entregado y el recaudo no está anotado. Marcarlo no es un cobro de este sitio. El total guardado no cambia."
          : "Está entregado y el recaudo no está anotado. Lo marca el propietario. El total guardado no cambia.",
    },
    {
      id: "cola-flete-devolucion",
      title: "Falta anotar el flete de la devolución",
      hint: canManageOrderMoney
        ? "Vacío no resta. Si no hubo flete, anota 0; si lo hubo, anótalo. El total guardado no cambia."
        : "Vacío no resta. Lo anota el propietario. El total guardado no cambia.",
      short: "flete devolución",
      cta: canManageOrderMoney ? "Anotar flete" : "Ver pedido",
      match: needsReturnFreight,
      note: () =>
        canManageOrderMoney
          ? "El flete no está anotado. Vacío no resta. El total guardado no cambia."
          : "El flete no está anotado. Lo anota el propietario. El total guardado no cambia.",
    },
  ];
}