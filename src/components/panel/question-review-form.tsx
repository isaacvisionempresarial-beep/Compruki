"use client";

import { useActionState, useEffect, useState } from "react";
import {
  draftOwnerQuestionAnswerAction,
  resolvePendingApprovalAction,
} from "@/server/approval-actions";
import { QuestionReviewPreviewBox } from "@/components/panel/question-review-preview-box";
import { QuestionReviewDraftSection } from "@/components/panel/question-review-draft-section";
import { QuestionReviewResolveSection } from "@/components/panel/question-review-resolve-section";
import { suggestedDraft } from "@/components/panel/question-review-form-shared";
import {
  questionReviewDraftInitial,
  questionReviewResolveInitial,
} from "@/components/panel/question-review-form-derived";
import type { QuestionReviewFormProps } from "@/components/panel/question-review-form-props";

export type { QuestionReviewPreview } from "@/components/panel/question-review-form-shared";

export function QuestionReviewForm({ id, preview, canApproveCatalog }: QuestionReviewFormProps) {
  const [state, action, pending] = useActionState(resolvePendingApprovalAction, questionReviewResolveInitial);
  const [draftState, draftAction, drafting] = useActionState(draftOwnerQuestionAnswerAction, questionReviewDraftInitial);
  const seed = suggestedDraft(preview.autoReply);
  const [answer, setAnswer] = useState(seed);

  useEffect(() => {
    if (draftState.draft) setAnswer(draftState.draft);
  }, [draftState.draft]);

  return (
    <div className="mt-2 space-y-2">
      <QuestionReviewPreviewBox preview={preview} seed={seed} />
      <QuestionReviewDraftSection id={id} draftAction={draftAction} drafting={drafting} draftState={draftState} />
      <QuestionReviewResolveSection
        id={id}
        action={action}
        pending={pending}
        state={state}
        answer={answer}
        setAnswer={setAnswer}
        canApproveCatalog={canApproveCatalog}
      />
    </div>
  );
}