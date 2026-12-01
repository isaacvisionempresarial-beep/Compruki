import { rememberSupportDraft } from "@/server/agent-support-draft-cache";
import { parseOpenAISupportDraft } from "@/server/agent-support-draft-template";
import type { SupportResolutionDraft } from "@/server/agent-support-draft-types";
import {
  SUPPORT_DRAFT_SYSTEM,
  supportDraftUserPayload,
} from "@/server/agent-support-draft-generate-openai-prompt";
import type { StoreOrder } from "@/lib/store-order";

export async function tryOpenAISupportDraft(
  order: StoreOrder,
  template: SupportResolutionDraft,
): Promise<SupportResolutionDraft> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: SUPPORT_DRAFT_SYSTEM,
      user: JSON.stringify(supportDraftUserPayload(order)),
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
