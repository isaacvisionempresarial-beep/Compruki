import type { AnswerableProduct } from "@/lib/product-answers";
import type { OwnerAnswerDraft } from "@/server/agent-product-questions-types";
import { parseOpenAIOwnerAnswerDraft } from "@/server/agent-product-questions-template";
import { OWNER_ANSWER_SYSTEM } from "@/server/agent-product-questions-draft-openai-system";
import { ownerAnswerUserJson } from "@/server/agent-product-questions-draft-openai-user";

export async function tryOpenAIOwnerAnswer(
  product: AnswerableProduct & { sku: string; title: string }, question: string, template: OwnerAnswerDraft,
): Promise<OwnerAnswerDraft> {
  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const completion = await chatJsonCompletion({
      system: OWNER_ANSWER_SYSTEM, user: ownerAnswerUserJson(product, question), maxTokens: 320,
    });
    if (!completion.ok) return template;
    const draft = parseOpenAIOwnerAnswerDraft(completion.text);
    if (!draft) return template;
    return { text: draft, via: "openai", costEstimateCop: completion.costEstimateCop };
  } catch {
    return template;
  }
}
