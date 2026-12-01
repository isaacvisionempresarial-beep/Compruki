import type { OrderAction } from "@/lib/order-actions-specs";

export function needsCustomerReason(action: OrderAction) {
  return action === "cancelar" || action === "incidencia" || action === "devolver";
}

export function ownerOnlyOrderIntent(action: string) {
  return action === "cobrar" || action === "quitar_cobro";
}
