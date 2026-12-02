import type { InboxReplyDraft } from "@/server/agent-inbox-draft-types";
import { scrub } from "@/server/agent-inbox-draft-template";
import { INBOX_DRAFT_OPENAI_SYSTEM } from "@/server/agent-inbox-draft-openai-system";
import { inboxDraftUserPayload, type InboxDraftOpenAIInput } from "@/server/agent-inbox-draft-generate-openai-user";
export async function generateInboxReplyWithOpenAI(input: InboxDraftOpenAIInput): Promise<InboxReplyDraft> {
  const { chatJsonCompletion } = await import("@/server/openai-client");
  const completion = await chatJsonCompletion({ system: INBOX_DRAFT_OPENAI_SYSTEM, user: inboxDraftUserPayload(input), maxTokens: 400 });
  if (!completion.ok) return input.template;
  const data = JSON.parse(completion.text) as { message?: unknown };
  const message = typeof data.message === "string" ? scrub(data.message).slice(0, 500) : "";
  return message.length < 12 ? input.template : { text: message, via: "openai", costEstimateCop: completion.costEstimateCop };
}
