export type ResolveApprovalState = { error: string | null; message: string | null };

export type DraftQuestionAnswerState = {
  error: string | null;
  draft: string | null;
  via: "openai" | "plantilla" | null;
  message: string | null;
};


export const draftQuestionInitial: DraftQuestionAnswerState = {
  error: null,
  draft: null,
  via: null,
  message: null,
};


