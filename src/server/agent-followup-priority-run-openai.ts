import type { StoreOrder } from "@/lib/store-order";
import type { FollowupPriority } from "@/server/agent-followup-priority-types";
import { rememberFollowupPriority } from "@/server/agent-followup-priority-cache";
import { parseOpenAIFollowupPriority } from "@/server/agent-followup-priority-template";
import { FOLLOWUP_PRIORITY_SYSTEM, followupPrioritySample } from "@/server/agent-followup-priority-run-openai-sample";

export async function generateFollowupPriorityOpenAI(
  orders: StoreOrder[],
  template: FollowupPriority,
): Promise<FollowupPriority> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: FOLLOWUP_PRIORITY_SYSTEM,
      user: JSON.stringify({ orders: followupPrioritySample(orders) }),
      maxTokens: 700,
    });

    const parsed = completion.ok ? parseOpenAIFollowupPriority(completion.text, orders) : null;
    const pack: FollowupPriority = completion.ok && parsed
      ? { suggestions: parsed, via: "openai", costEstimateCop: completion.costEstimateCop }
      : template;
    rememberFollowupPriority(pack);
    return pack;
  } catch {
    rememberFollowupPriority(template);
    return template;
  }
}
