import type { AnswerableProduct } from "@/lib/product-answers";
import type { OwnerAnswerDraft } from "@/server/agent-product-questions-types";
import { buildOwnerAnswerTemplate } from "@/server/agent-product-questions-template";
import { tryOpenAIOwnerAnswer } from "@/server/agent-product-questions-draft-openai";

/**
 * AG-05 · borrador de respuesta para el dueño (no publica solo).
 * OpenAI si responde; si no, plantilla a partir de la ficha.
 */
export async function draftOwnerProductAnswer(
  product: AnswerableProduct & { sku: string; title: string },
  question: string,
): Promise<OwnerAnswerDraft> {
  const template = buildOwnerAnswerTemplate(product, question);
  const { openAIKeyConfigured } = await import("@/server/openai-client");
  if (!openAIKeyConfigured()) return template;
  return tryOpenAIOwnerAnswer(product, question, template);
}
