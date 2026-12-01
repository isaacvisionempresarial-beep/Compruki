import type { StoreOrder } from "@/lib/store-order";
import { needsBuyerNoteReview, needsCustomerNotice, needsIncidenceReason } from "@/lib/store-order";
import type { FollowupPriority, FollowupSuggestion } from "@/server/agent-followup-priority-types";

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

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

export function parseOpenAIFollowupPriority(
  raw: string,
  orders: StoreOrder[],
): FollowupSuggestion[] | null {
  try {
    const data = JSON.parse(raw) as { suggestions?: unknown };
    if (!Array.isArray(data.suggestions)) return null;
    const byNumber = new Map(orders.map((order) => [order.number.toUpperCase(), order]));
    const out: FollowupSuggestion[] = [];
    for (const item of data.suggestions) {
      if (!item || typeof item !== "object") continue;
      const row = item as Record<string, unknown>;
      const number = String(row.orderNumber ?? "").trim().toUpperCase();
      const reason = scrub(String(row.reason ?? "")).slice(0, 180);
      const order = byNumber.get(number);
      if (!order || reason.length < 8) continue;
      out.push({
        orderNumber: order.number,
        customerName: order.customerName.trim() || "Sin nombre",
        phone: order.phone,
        reason,
      });
    }
    return out.length > 0 ? out.slice(0, 8) : null;
  } catch {
    return null;
  }
}