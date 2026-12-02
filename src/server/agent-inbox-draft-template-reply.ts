import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import { firstNameFrom } from "@/server/agent-inbox-draft-template-text";
import { handoffReplyText } from "@/server/agent-inbox-draft-template-handoff";

export type InboxReplyInput = { contactName: string; messages: InboxMessage[]; orders: PhoneOrderChip[]; botQueue?: null | "handoff" | "escalated"; };

export function inboxReplyText(input: InboxReplyInput): string {
  const hello = firstNameFrom(input.contactName); const greet = hello ? `Hola ${hello}.` : "Hola.";
  const [lastInbound, order] = [[...input.messages].reverse().find((msg) => msg.direction === "inbound"), input.orders[0]];
  return input.botQueue === "handoff" || input.botQueue === "escalated" ? handoffReplyText(greet, lastInbound?.body?.trim().slice(0, 80))
    : order ? `${greet} Sobre tu pedido ${order.number} (${order.statusLabel}, ${order.totalLabel}): ¿en qué te ayudo?`
    : lastInbound?.body?.trim() ? `${greet} Gracias por escribirnos. Recibí tu mensaje («${lastInbound.body.trim().slice(0, 80)}»). ¿Me confirmas ciudad y qué necesitas?`
    : `${greet} Gracias por escribirnos a Compruki. ¿En qué te ayudamos?`;
}
