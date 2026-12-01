"use client";

import { useActionState, useEffect, useState } from "react";
import {
  draftOwnerQuestionAnswerAction,
  resolvePendingApprovalAction,
  type DraftQuestionAnswerState,
  type ResolveApprovalState,
} from "@/server/approval-actions";
import { QuestionReviewPreviewBox } from "@/components/panel/question-review-preview-box";
import { QuestionReviewDraftSection } from "@/components/panel/question-review-draft-section";
import { QuestionReviewResolveSection } from "@/components/panel/question-review-resolve-section";
import {
  suggestedDraft,
  type QuestionReviewPreview,
} from "@/components/panel/question-review-form-shared";

export type { QuestionReviewPreview } from "@/components/panel/question-review-form-shared";

const initial: ResolveApprovalState = { error: null, message: null };
const draftInitial: DraftQuestionAnswerState = {
  error: null,
  draft: null,
  via: null,
  message: null,
};

export function QuestionReviewForm({
  id,
  preview,
  canApproveCatalog,
}: {
  id: string;
  preview: QuestionReviewPreview;
  canApproveCatalog: boolean;
}) {
  const [state, action, pending] = useActionState(resolvePendingApprovalAction, initial);
  const [draftState, draftAction, drafting] = useActionState(draftOwnerQuestionAnswerAction, draftInitial);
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