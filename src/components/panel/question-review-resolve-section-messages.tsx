import type { QuestionReviewResolveSectionProps } from "@/components/panel/question-review-resolve-section-props";

export function QuestionReviewResolveSectionMessages({
  state,
}: Pick<QuestionReviewResolveSectionProps, "state">) {
  return (
    <>
      {state.error ? (
        <p role="alert" className="text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p role="status" className="text-sm font-medium text-accent-strong">
          {state.message}
        </p>
      ) : null}
    </>
  );
}
