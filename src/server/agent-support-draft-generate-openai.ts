import { STATUS_LABEL } from "@/lib/demo-data";
import { formatCop } from "@/lib/format";
import { rememberSupportDraft } from "@/server/agent-support-draft-cache";
import { parseOpenAISupportDraft } from "@/server/agent-support-draft-template";
import type { SupportResolutionDraft } from "@/server/agent-support-draft-types";
import type { StoreOrder } from "@/lib/store-order";

export async function tryOpenAISupportDraft(
  order: StoreOrder,
  template: SupportResolutionDraft,
): Promise<SupportResolutionDraft> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const firstName = order.customerName.trim().split(/\s+/)[0] ?? "";
    const system = [
      "Eres AG-09 Posventa de COMPRUKI (panel dueño, Colombia).",
      "Devuelve SOLO JSON: {bullets:string[], customerNote:string}.",
      "bullets: 2 a 4 pasos internos para el dueño (no inventes reembolsos ni plazos).",
      "customerNote: mensaje corto al cliente (≤400 chars). Español colombiano claro.",
      "Usa solo el estado y el motivo del pedido. No menciones Dropi ni OpenAI.",
      "Esto es un borrador: un humano decide; no resuelve ni envía solo.",
    ].join(" ");

    const completion = await chatJsonCompletion({
      system,
      user: JSON.stringify({
        number: order.number,
        status: order.status,
        statusLabel: STATUS_LABEL[order.status],
        reason: order.customerReason?.trim().slice(0, 200) || null,
        totalLabel: formatCop(order.total),
        hasProviderRef: Boolean(order.providerRef?.trim()),
        collected: order.collected,
        firstName: firstName.length >= 2 ? firstName : null,
        city: order.city,
      }),
      maxTokens: 420,
    });

    if (!completion.ok) {
      rememberSupportDraft(template);
      return template;
    }

    const parsed = parseOpenAISupportDraft(completion.text);
    if (!parsed) {
      rememberSupportDraft(template);
      return template;
    }

    const draft: SupportResolutionDraft = {
      orderNumber: order.number,
      bullets: parsed.bullets,
      customerNote: parsed.customerNote,
      via: "openai",
      costEstimateCop: completion.costEstimateCop,
    };
    rememberSupportDraft(draft);
    return draft;
  } catch {
    rememberSupportDraft(template);
    return template;
  }
}
