"use client";

import { QuestionReviewPreviewBox } from "@/components/panel/question-review-preview-box";
import { QuestionReviewDraftSection } from "@/components/panel/question-review-draft-section";
import { QuestionReviewResolveSection } from "@/components/panel/question-review-resolve-section";
import { useQuestionReviewFormState } from "@/components/panel/use-question-review-form-state";
import type { QuestionReviewFormProps } from "@/components/panel/question-review-form-props";

export type { QuestionReviewPreview } from "@/components/panel/question-review-form-shared";

export function QuestionReviewForm({ id, preview, canApproveCatalog }: QuestionReviewFormProps) {
  const { state, action, pending, draftState, draftAction, drafting, seed, answer, setAnswer } = useQuestionReviewFormState(preview);

  return (
    <div className="mt-2 space-y-2">
      <QuestionReviewPreviewBox preview={preview} seed={seed} />
      <QuestionReviewDraftSection id={id} draftAction={draftAction} drafting={drafting} draftState={draftState} />
      <QuestionReviewResolveSection id={id} action={action} pending={pending} state={state} answer={answer} setAnswer={setAnswer} canApproveCatalog={canApproveCatalog} />
    </div>
  );
}
