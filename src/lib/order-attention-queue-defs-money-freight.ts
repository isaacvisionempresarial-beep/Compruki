import { needsReturnFreight } from "@/lib/store-order";
import type { AttentionOrder } from "@/lib/order-attention-types";
import type { AttentionQueueDef } from "@/lib/order-attention-queue-defs-type";

export function attentionQueueDefsMoneyFreight<T extends AttentionOrder>(canManageOrderMoney: boolean): AttentionQueueDef<T>[] {
  return [
    {
      id: "cola-flete-devolucion",
      title: "Falta anotar el flete de la devolución",
      hint: canManageOrderMoney
        ? "Vacío no resta. Si no hubo flete, anota 0; si lo hubo, anótalo. El total guardado no cambia."
        : "Vacío no resta. Lo anota el propietario. El total guardado no cambia.",
      short: "flete devolución", cta: canManageOrderMoney ? "Anotar flete" : "Ver pedido",
      match: needsReturnFreight,
      note: () =>
        canManageOrderMoney
          ? "El flete no está anotado. Vacío no resta. El total guardado no cambia."
          : "El flete no está anotado. Lo anota el propietario. El total guardado no cambia.",
    },
  ];
}
