"use server";

import {
  PRODUCT_QUESTION_BURST_ERROR,
  PRODUCT_QUESTION_RULE,
} from "@/lib/public-limits";
import { clientAddress, takePublicAttempt } from "@/server/public-guard";
import type { SendProductQuestionState } from "@/server/product-question-actions-types";
import { runSendProductQuestion } from "@/server/product-question-actions-send-run";

export async function sendProductQuestionAction(
  _state: SendProductQuestionState,
  formData: FormData,
): Promise<SendProductQuestionState> {
  const address = await clientAddress();
  if (!(await takePublicAttempt("product-question", address, PRODUCT_QUESTION_RULE))) {
    return { error: PRODUCT_QUESTION_BURST_ERROR, message: null };
  }

  const sku = String(formData.get("sku") ?? "")
    .trim()
    .toUpperCase()
    .slice(0, 40);
  const question = String(formData.get("question") ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 200);

  return runSendProductQuestion(sku, question);
}
