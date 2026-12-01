import type { StoreOrder } from "@/lib/store-order";
import { needsBuyerNoteReview, needsCustomerNotice, needsIncidenceReason } from "@/lib/store-order";
import type { FollowupPriority, FollowupSuggestion } from "@/server/agent-followup-priority-types";

export { parseOpenAIFollowupPriority } from "@/server/agent-followup-priority-parse";

function candidates(orders: StoreOrder[]): FollowupSuggestion[] {
  const out: FollowupSuggestion[] = [];
  for (const order of orders) {
    if (["cancelado", "devuelto"].includes(order.status)) continue;
    let reason = "";
    if (needsBuyerNoteReview(order)) {
      reason = "El comprador dejó un aviso sin leer en el pedido.";
    } else if (order.status === "incidencia") {
      reason = needsIncidenceReason(order)
        ? "Incidencia sin motivo anotado: conviene contactar."
        : "Incidencia abierta: avisar avance al cliente.";
    } else if (needsCustomerNotice(order)) {
      reason = "Falta marcar el aviso al cliente tras un cambio.";
    } else if (order.status === "pendiente_confirmacion") {
      reason = "Pendiente de confirmación: verificar datos o interés.";
    } else if (order.status === "entregado" && !order.customerNotifiedAt) {
      reason = "Entregado: seguimiento breve de satisfacción (opcional).";
    }
    if (!reason) continue;
    out.push({
      orderNumber: order.number,
      customerName: order.customerName.trim() || "Sin nombre",
      phone: order.phone,
      reason,
    });
  }
  return out.slice(0, 8);
}

/** Plantilla local sin modelo. */
export function buildFollowupPriorityTemplate(orders: StoreOrder[]): FollowupPriority {
  return {
    suggestions: candidates(orders),
    via: "plantilla",
    costEstimateCop: 0,
  };
}
