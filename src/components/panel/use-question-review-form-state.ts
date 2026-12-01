"use client";

import { useActionState, useEffect, useState } from "react";
import { draftOwnerQuestionAnswerAction, resolvePendingApprovalAction } from "@/server/approval-actions";
import { suggestedDraft } from "@/components/panel/question-review-form-shared";
import { questionReviewDraftInitial, questionReviewResolveInitial } from "@/components/panel/question-review-form-derived";
import type { QuestionReviewFormProps } from "@/components/panel/question-review-form-props";

export function useQuestionReviewFormState(preview: QuestionReviewFormProps["preview"]) {
  const [state, action, pending] = useActionState(resolvePendingApprovalAction, questionReviewResolveInitial);
  const [draftState, draftAction, drafting] = useActionState(draftOwnerQuestionAnswerAction, questionReviewDraftInitial);
  const seed = suggestedDraft(preview.autoReply);
  const [answer, setAnswer] = useState(seed);

  useEffect(() => { if (draftState.draft) setAnswer(draftState.draft); }, [draftState.draft]);

  return { state, action, pending, draftState, draftAction, drafting, seed, answer, setAnswer };
}
