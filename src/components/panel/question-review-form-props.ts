import type { QuestionReviewPreview } from "@/components/panel/question-review-form-shared";

export type QuestionReviewFormProps = {
  id: string;
  preview: QuestionReviewPreview;
  canApproveCatalog: boolean;
};