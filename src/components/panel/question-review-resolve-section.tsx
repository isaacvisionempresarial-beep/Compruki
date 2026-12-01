"use client";

import { QuestionReviewResolveTools } from "@/components/panel/question-review-resolve-tools";
import type { QuestionReviewResolveSectionProps } from "@/components/panel/question-review-resolve-section-props";

export function QuestionReviewResolveSection({
  id,
  action,
  pending,
  state,
  answer,
  setAnswer,
  canApproveCatalog,
}: QuestionReviewResolveSectionProps) {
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
      <QuestionReviewResolveTools pending={pending} answer={answer} canApproveCatalog={canApproveCatalog} />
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