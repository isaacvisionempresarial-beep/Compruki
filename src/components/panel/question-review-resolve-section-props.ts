import type { ResolveApprovalState } from "@/server/approval-actions";

export type QuestionReviewResolveSectionProps = {
  id: string;
  action: (payload: FormData) => void;
  pending: boolean;
  state: ResolveApprovalState;
  answer: string;
  setAnswer: (value: string) => void;
  canApproveCatalog: boolean;
};