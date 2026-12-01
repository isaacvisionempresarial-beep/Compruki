import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxReplyDraft } from "@/server/agent-inbox-draft-types";

export function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function firstNameFrom(contactName: string) {
  const first = contactName.trim().split(/\s+/).filter(Boolean)[0] || "";
  if (!first || /^\d+$/.test(first) || /^57\d+$/.test(first)) return "";
  return first;
}

/** Borrador local sin OpenAI (siempre disponible). */
export function buildInboxReplyTemplate(input: {
  contactName: string;
  messages: InboxMessage[];
  orders: PhoneOrderChip[];
  botQueue?: null | "handoff" | "escalated";
}): InboxReplyDraft {
  const hello = firstNameFrom(input.contactName);
  const greet = hello ? `Hola ${hello}.` : "Hola.";
  const lastInbound = [...input.messages].reverse().find((msg) => msg.direction === "inbound");
  const order = input.orders[0];
  let text: string;
  if (input.botQueue === "handoff" || input.botQueue === "escalated") {
    const snippet = lastInbound?.body?.trim().slice(0, 80);
    text = snippet
      ? `${greet} Ya te atiende un asesor. Sobre «${snippet}»: ¿me confirmas ciudad y qué necesitas para avanzar?`
      : `${greet} Ya te atiende un asesor. ¿En qué te ayudamos para continuar?`;
  } else if (order) {
    text = `${greet} Sobre tu pedido ${order.number} (${order.statusLabel}, ${order.totalLabel}): ¿en qué te ayudo?`;
  } else if (lastInbound?.body?.trim()) {
    const snippet = lastInbound.body.trim().slice(0, 80);
    text = `${greet} Gracias por escribirnos. Recibí tu mensaje («${snippet}»). ¿Me confirmas ciudad y qué necesitas?`;
  } else {
    text = `${greet} Gracias por escribirnos a Compruki. ¿En qué te ayudamos?`;
  }
  return { text: scrub(text).slice(0, 500), via: "plantilla", costEstimateCop: 0 };
}
