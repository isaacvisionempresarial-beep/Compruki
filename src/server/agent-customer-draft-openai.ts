import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { customerMessage, type StoreOrder } from "@/lib/store-order";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Interpreta JSON de borrador AG-07. */
export function parseOpenAICustomerDraft(raw: string): string | null {
  try {
    const data = JSON.parse(raw) as { message?: unknown };
    const message = typeof data.message === "string" ? scrub(data.message).slice(0, 500) : "";
    return message.length >= 12 ? message : null;
  } catch {
    return null;
  }
}

/** Plantilla local (mismo tono que el mensaje de ficha). */
export function buildCustomerMessageTemplate(order: StoreOrder): CustomerMessageDraft {
  return {
    orderNumber: order.number,
    text: customerMessage(order).slice(0, 500),
    via: "plantilla",
    costEstimateCop: 0,
  };
}

export async function generateCustomerMessageDraftWithOpenAI(
  order: StoreOrder,
  template: CustomerMessageDraft,
): Promise<CustomerMessageDraft> {
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) return template;

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const firstName = order.customerName.trim().split(/\s+/)[0] ?? "";
    const system = [
      "Eres AG-07 Gestor de Clientes de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {message:string}.",
      "message: texto corto para WhatsApp o SMS (≤500 chars), tono claro y respetuoso.",
      "Usa solo el estado del pedido y el total guardado. No inventes fechas de entrega ni pagos cobrados.",
      "Pagas al recibir. Nadie cobra en la tienda web. No menciones Dropi ni OpenAI.",
      "Esto es un borrador: un humano lo copia; no se envía solo.",
    ].join(" ");

    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({
        firstName: firstName.length >= 2 ? firstName : null,
        number: order.number,
        status: order.status,
        statusLabel: STATUS_LABEL[order.status],
        collected: order.collected,
        totalLabel: formatCop(order.total),
        city: order.city,
        template: template.text,
        hasCustomerReason: Boolean(order.customerReason?.trim()),
      }),
      maxTokens: 280,
    });

    if (!completion.ok) return template;

    const message = parseOpenAICustomerDraft(completion.text);
    if (!message) return template;

    return {
      orderNumber: order.number,
      text: message,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
  } catch {
    return template;
  }
}