import { formatDay } from "@/lib/format";
import type { CustomerOrder } from "@/lib/store-order";

export function confirmationHeroCopy(order: CustomerOrder, justPlaced: boolean, repeated: boolean) {
  return {
    heroEyebrow: repeated ? "Pedido ya pendiente" : justPlaced ? "Pedido registrado" : "Tu pedido",
    heroNote: repeated
      ? "Ya estaba pendiente con estos productos y esta dirección. No se creó otro. El total guardado no cambió."
      : `Lo dejaste el ${formatDay(order.createdAt.slice(0, 10))}. El total guardado no cambia.`,
  }; }
