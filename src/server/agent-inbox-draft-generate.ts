import { openAIKeyConfigured } from "@/server/openai-client";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxReplyDraft } from "@/server/agent-inbox-draft-types";
import { buildInboxReplyTemplate } from "@/server/agent-inbox-draft-template";
import { generateInboxReplyWithOpenAI } from "@/server/agent-inbox-draft-generate-openai";
export async function generateInboxReplyDraft(input: { contactName: string; messages: InboxMessage[]; orders: PhoneOrderChip[]; botQueue?: null | "handoff" | "escalated"; }): Promise<InboxReplyDraft> { const template = buildInboxReplyTemplate(input); if (!openAIKeyConfigured()) return template; try { return await generateInboxReplyWithOpenAI({ ...input, template }); } catch { return template; } }
