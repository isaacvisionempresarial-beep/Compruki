"use client";

import type { ResolveApprovalState } from "@/server/approval-actions";

export function QuestionReviewResolveSection({
  id,
  action,
  pending,
  state,
  answer,
  setAnswer,
  canApproveCatalog,
}: {
  id: string;
  action: (payload: FormData) => void;
  pending: boolean;
  state: ResolveApprovalState;
  answer: string;
  setAnswer: (value: string) => void;
  canApproveCatalog: boolean;
}) {
  return (
    <form action={action} className="space-y-2">
      <input type="hidden" name="kind" value="pregunta" />
      <input type="hidden" name="id" value={id} />
      <label className="block text-xs font-semibold" htmlFor={`pregunta-respuesta-${id}`}>
        Respuesta para anotar en la ficha
        <textarea
          id={`pregunta-respuesta-${id}`}
          name="answer"
          rows={3}
          maxLength={400}
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          title="Anotarla escribe en Respuestas. El precio y la publicación no cambian."
          className="mt-1.5 w-full rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm font-normal text-ink focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
        />
      </label>
      {!canApproveCatalog ? (
        <p role="status" className="text-sm font-medium text-coral">
          Solo el propietario puede anotar en la ficha. Puedes descartar la pregunta.
        </p>
      ) : null}
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button
          type="submit"
          name="decision"
          value="approve"
          title="Anotarla escribe en Respuestas. El precio y la publicación no cambian."
          disabled={pending || !canApproveCatalog || answer.trim().length < 4}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          {pending ? "…" : "Anotar en ficha"}
        </button>
        <button
          type="submit"
          name="decision"
          value="reject"
          title="Descartarla no escribe en la ficha ni cobra."
          disabled={pending}
          className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold text-ink hover:bg-subtle disabled:opacity-55"
        >
          {pending ? "…" : "Descartar"}
        </button>
      </nav>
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
    </form>
  );
}