"use client";

import type { DraftQuestionAnswerState } from "@/server/approval-actions";

export function QuestionReviewDraftSection({
  id,
  draftAction,
  drafting,
  draftState,
}: {
  id: string;
  draftAction: (payload: FormData) => void;
  drafting: boolean;
  draftState: DraftQuestionAnswerState;
}) {
  return (
    <>
      <form action={draftAction} className="flex flex-wrap items-center gap-2">
        <input type="hidden" name="id" value={id} />
        <button
          type="submit"
          disabled={drafting}
          title="Genera un borrador AG-05. No anota en la ficha."
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-55"
        >
          {drafting ? "Generando…" : "Generar borrador IA"}
        </button>
        {draftState.via ? (
          <span className="text-[11px] text-muted">
            vía {draftState.via === "openai" ? "modelo" : "plantilla"}
          </span>
        ) : null}
      </form>
      {draftState.error ? (
        <p role="alert" className="text-sm font-medium text-danger">
          {draftState.error}
        </p>
      ) : null}
      {draftState.message ? (
        <p role="status" className="text-sm font-medium text-accent-strong">
          {draftState.message}
        </p>
      ) : null}
    </>
  );
}