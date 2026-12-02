import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxReplyDraft } from "@/server/agent-inbox-draft-types";
import { firstNameFrom } from "@/server/agent-inbox-draft-template";
export type InboxDraftOpenAIInput = {
  contactName: string; messages: InboxMessage[]; orders: PhoneOrderChip[];
  botQueue?: null | "handoff" | "escalated"; template: InboxReplyDraft;
};
export function inboxDraftUserPayload(input: InboxDraftOpenAIInput): string {
  const recent = input.messages.slice(-8).map((msg) => ({ dir: msg.direction === "inbound" ? "cliente" : "tienda", type: msg.messageType, text: msg.body.slice(0, 180) }));
  return JSON.stringify({ firstName: firstNameFrom(input.contactName) || null, orders: input.orders.slice(0, 3), botQueue: input.botQueue ?? null, recent, template: input.template.text });
}
