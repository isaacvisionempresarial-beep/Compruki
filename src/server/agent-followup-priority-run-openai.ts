import { STATUS_LABEL } from "@/lib/demo-data";
import { needsBuyerNoteReview, needsCustomerNotice } from "@/lib/store-order";
import type { StoreOrder } from "@/lib/store-order";
import type { FollowupPriority } from "@/server/agent-followup-priority-types";
import { rememberFollowupPriority } from "@/server/agent-followup-priority-cache";
import { parseOpenAIFollowupPriority } from "@/server/agent-followup-priority-template";

export async function generateFollowupPriorityOpenAI(
  orders: StoreOrder[],
  template: FollowupPriority,
): Promise<FollowupPriority> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const sample = orders
      .filter((order) => !["cancelado"].includes(order.status))
      .slice(0, 24)
      .map((order) => ({
        number: order.number,
        status: order.status,
        statusLabel: STATUS_LABEL[order.status],
        name: order.customerName.trim().slice(0, 40),
        needsNotice: needsCustomerNotice(order),
        buyerNotePending: needsBuyerNoteReview(order),
        incidence: order.status === "incidencia",
      }));

    const system = [
      "Eres AG-07 Gestor de Clientes de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {suggestions:[{orderNumber,reason}]}.",
      "Máximo 8. Solo pedidos que merecen seguimiento humano pronto.",
      "reason ≤180 chars. Español colombiano. No menciones Dropi ni OpenAI.",
      "No inventes pedidos. No digas que enviaste WhatsApp.",
    ].join(" ");

    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({ orders: sample }),
      maxTokens: 700,
    });

    if (!completion.ok) {
      rememberFollowupPriority(template);
      return template;
    }

    const parsed = parseOpenAIFollowupPriority(completion.text, orders);
    if (!parsed) {
      rememberFollowupPriority(template);
      return template;
    }

    const pack: FollowupPriority = {
      suggestions: parsed,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberFollowupPriority(pack);
    return pack;
  } catch {
    rememberFollowupPriority(template);
    return template;
  }
}
