import type { SendProductQuestionState } from "@/server/product-question-actions";

export function ProductQuestionHandoffStatus({ handoffState }: { handoffState: SendProductQuestionState }) {
  return (
    <>
      {handoffState.error ? (
        <p role="alert" className="mt-2 text-xs font-medium text-danger">
          {handoffState.error}
        </p>
      ) : null}
      {handoffState.message ? (
        <p role="status" className="mt-2 text-xs font-medium text-accent-strong">
          {handoffState.message}
        </p>
      ) : null}
    </>
  );
}
