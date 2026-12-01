import { customerMessage, type StoreOrder } from "@/lib/store-order";
import type { CustomerMessageDraft } from "@/server/agent-customer-draft-types";

export function scrub(text: string) {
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
