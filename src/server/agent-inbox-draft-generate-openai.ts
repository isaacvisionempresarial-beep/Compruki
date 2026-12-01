import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxReplyDraft } from "@/server/agent-inbox-draft-types";
import { firstNameFrom, scrub } from "@/server/agent-inbox-draft-template";
import { INBOX_DRAFT_OPENAI_SYSTEM } from "@/server/agent-inbox-draft-openai-system";

export async function generateInboxReplyWithOpenAI(input: {
  contactName: string; messages: InboxMessage[]; orders: PhoneOrderChip[];
  botQueue?: null | "handoff" | "escalated"; template: InboxReplyDraft;
}): Promise<InboxReplyDraft> {
  const { chatJsonCompletion } = await import("@/server/openai-client");
  const recent = input.messages.slice(-8).map((msg) => ({ dir: msg.direction === "inbound" ? "cliente" : "tienda", type: msg.messageType, text: msg.body.slice(0, 180) }));
  const user = JSON.stringify({ firstName: firstNameFrom(input.contactName) || null, orders: input.orders.slice(0, 3), botQueue: input.botQueue ?? null, recent, template: input.template.text });
  const completion = await chatJsonCompletion({ system: INBOX_DRAFT_OPENAI_SYSTEM, user, maxTokens: 400 });
  if (!completion.ok) return input.template;
  const data = JSON.parse(completion.text) as { message?: unknown };
  const message = typeof data.message === "string" ? scrub(data.message).slice(0, 500) : "";
  return message.length < 12 ? input.template : { text: message, via: "openai", costEstimateCop: completion.costEstimateCop };
}
