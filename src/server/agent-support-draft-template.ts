import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import type { SupportResolutionDraft } from "@/server/agent-support-draft-types";

export { parseOpenAISupportDraft } from "@/server/agent-support-draft-parse";

/** Plantilla local para el dueño. */
export function buildSupportDraftTemplate(order: StoreOrder): SupportResolutionDraft {
  const status = STATUS_LABEL[order.status] ?? order.status;
  const reason = order.customerReason?.trim() || "Sin motivo anotado.";
  const bullets = [
    `${order.number} está en «${status}». Revisar motivo: ${reason.slice(0, 120)}`,
    `Total guardado ${formatCop(order.total)}. Resolver o devolver no cobra en el sitio.`,
    order.providerRef?.trim()
      ? "Hay número de sincronización anotado: contrastar con el proveedor a mano."
      : "Sin número de sincronización: anótalo si aplica antes de cerrar el caso.",
  ];
  if (order.status === "incidencia" && !order.customerReason?.trim()) {
    bullets.push("Falta el motivo de la incidencia antes de resolverla.");
  }
  const first = order.customerName.trim().split(/\s+/)[0] ?? "";
  const hello = first.length >= 2 ? `Hola ${first}.` : "Hola.";
  const customerNote =
    order.status === "incidencia"
      ? `${hello} Estamos revisando tu pedido ${order.number}. Te avisamos cuando quede resuelto. Nadie cobra en la tienda web.`
      : order.status === "devuelto"
        ? `${hello} Tu pedido ${order.number} quedó marcado como devolución. Si necesitas algo más, escríbenos.`
        : `${hello} Sobre tu pedido ${order.number}: estamos revisando el caso. El total guardado no cambia desde este mensaje.`;

  return {
    orderNumber: order.number,
    bullets,
    customerNote: customerNote.slice(0, 400),
    via: "plantilla",
    costEstimateCop: 0,
  };
}
