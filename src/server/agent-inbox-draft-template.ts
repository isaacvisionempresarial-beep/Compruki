import type { InboxReplyDraft } from "@/server/agent-inbox-draft-types";
import { scrub } from "@/server/agent-inbox-draft-template-text";
import { inboxReplyText, type InboxReplyInput } from "@/server/agent-inbox-draft-template-reply";

export { firstNameFrom, scrub } from "@/server/agent-inbox-draft-template-text";

/** Borrador local sin OpenAI (siempre disponible). */
export function buildInboxReplyTemplate(input: InboxReplyInput): InboxReplyDraft {
  return { text: scrub(inboxReplyText(input)).slice(0, 500), via: "plantilla", costEstimateCop: 0 };
}
