"use server";

import { getOpenProductQuestion } from "@/server/product-questions";
import {
  draftQuestionInitial,
  type DraftQuestionAnswerState,
} from "@/server/approval-actions-types";
import { draftOwnerAnswerForOpenQuestion } from "@/server/approval-actions-draft-run-product";

type Access = { user: { id: string }; actorName: string };

export async function runDraftOwnerQuestionAnswer(
  access: Access,
  id: string,
): Promise<DraftQuestionAnswerState> {
  const open = await getOpenProductQuestion(id);
  if (!open) return { ...draftQuestionInitial, error: "Esa pregunta ya no está abierta." };

  return draftOwnerAnswerForOpenQuestion({
    access,
    productSku: open.productSku,
    question: open.question,
  });
}
