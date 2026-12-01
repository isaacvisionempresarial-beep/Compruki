import type { ResolveApprovalState, DraftQuestionAnswerState } from "@/server/approval-actions";

export const questionReviewResolveInitial: ResolveApprovalState = { error: null, message: null };
export const questionReviewDraftInitial: DraftQuestionAnswerState = {
  error: null,
  draft: null,
  via: null,
  message: null,
};