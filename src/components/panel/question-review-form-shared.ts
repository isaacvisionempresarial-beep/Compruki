import { PRODUCT_QUESTION_HANDOFF_REPLY } from "@/lib/product-answers";

export type QuestionReviewPreview = {
  question: string;
  autoReply: string;
  sku: string;
};

export function suggestedDraft(autoReply: string) {
  const trimmed = autoReply.trim();
  if (!trimmed || trimmed === PRODUCT_QUESTION_HANDOFF_REPLY) return "";
  return trimmed.slice(0, 400);
}