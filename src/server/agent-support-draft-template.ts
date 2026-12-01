import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import type { SupportResolutionDraft } from "@/server/agent-support-draft-types";

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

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

/** Interpreta JSON de borrador AG-09. */
export function parseOpenAISupportDraft(raw: string): { bullets: string[]; customerNote: string } | null {
  try {
    const data = JSON.parse(raw) as { bullets?: unknown; customerNote?: unknown };
    const bullets = Array.isArray(data.bullets)
      ? data.bullets
          .map((item) => (typeof item === "string" ? scrub(item).slice(0, 220) : ""))
          .filter(Boolean)
          .slice(0, 4)
      : [];
    const customerNote =
      typeof data.customerNote === "string" ? scrub(data.customerNote).slice(0, 400) : "";
    if (bullets.length === 0 && customerNote.length < 12) return null;
    return {
      bullets: bullets.length > 0 ? bullets : ["Revisar el caso con los datos del pedido antes de cerrarlo."],
      customerNote:
        customerNote.length >= 12
          ? customerNote
          : "Estamos revisando tu pedido. Te avisamos cuando quede resuelto. Nadie cobra en la tienda web.",
    };
  } catch {
    return null;
  }
}