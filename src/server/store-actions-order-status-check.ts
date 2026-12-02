import { hasPermission } from "@/server/panel-auth";
import { ownerOnlyOrderIntent, type OrderAction } from "@/lib/store-order";
import { syncQueueWithOrderIncident } from "@/server/dropi-connection";
import { ORDER_ACTIONS } from "@/server/store-actions-shared";
import { refreshOrderStatusScreens } from "@/server/store-actions-order-status-refresh";
export function orderIntentError(intent: string, access: Parameters<typeof hasPermission>[0]): string | null {
  if (!ORDER_ACTIONS.includes(intent as OrderAction)) return "Esa acción no existe.";
  return ownerOnlyOrderIntent(intent) && !hasPermission(access, "orders_money") ? "Tu rol no permite marcar o quitar el cobro." : null;
}
export async function refreshAfterOrderStatus(orderId: string, intent: string) {
  if (intent === "incidencia" || intent === "resolver") await syncQueueWithOrderIncident(orderId, intent === "incidencia");
  refreshOrderStatusScreens(orderId);
}
