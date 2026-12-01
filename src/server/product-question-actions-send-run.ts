import {
  answerProductQuestion,
  productQuestionNeedsHandoff,
} from "@/lib/product-answers";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { loadPublishedProduct } from "@/server/product-question-actions-send-run-load";
import { createProductQuestionHandoff } from "@/server/product-question-actions-send-handoff";
import type { SendProductQuestionState } from "@/server/product-question-actions-types";

export async function runSendProductQuestion(
  sku: string,
  question: string,
): Promise<SendProductQuestionState> {
  if (!sku) return { error: "Falta el producto.", message: null };
  if (question.length < 8) {
    return { error: "Escribe una pregunta un poco más clara (mínimo 8 caracteres).", message: null };
  }

  const policy = await evaluateAgentPolicy("AG-05");
  if (!policy.ok) {
    return { error: policy.reason, message: null };
  }

  const loaded = await loadPublishedProduct(sku);
  if ("fail" in loaded) return loaded.fail;
  const { product } = loaded;

  const autoReply = answerProductQuestion(
    {
      description: product.description,
      highlights: product.highlights,
      answers: product.answers,
      price: product.price,
      available: product.available,
      variants: product.variants,
      sizeKind: product.sizeKind,
    },
    question,
  );

  if (!productQuestionNeedsHandoff(autoReply)) {
    return {
      error: "La ficha ya responde eso. No hace falta enviarla a la tienda.",
      message: null,
    };
  }

  return createProductQuestionHandoff(sku, question, autoReply);
}
