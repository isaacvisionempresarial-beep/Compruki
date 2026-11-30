"use client";

import { useActionState, useEffect, useState } from "react";
import { PRODUCT_QUESTION_HANDOFF_REPLY } from "@/lib/product-answers";
import {
  draftOwnerQuestionAnswerAction,
  resolvePendingApprovalAction,
  type DraftQuestionAnswerState,
  type ResolveApprovalState,
} from "@/server/approval-actions";

const initial: ResolveApprovalState = { error: null, message: null };
const draftInitial: DraftQuestionAnswerState = {
  error: null,
  draft: null,
  via: null,
  message: null,
};

export type QuestionReviewPreview = {
  question: string;
  autoReply: string;
  sku: string;
};

function suggestedDraft(autoReply: string) {
  const trimmed = autoReply.trim();
  if (!trimmed || trimmed === PRODUCT_QUESTION_HANDOFF_REPLY) return "";
  return trimmed.slice(0, 400);
}

export function QuestionReviewForm({
  id,
  preview,
  canApproveCatalog,
}: {
  id: string;
  preview: QuestionReviewPreview;
  canApproveCatalog: boolean;
}) {
  const [state, action, pending] = useActionState(resolvePendingApprovalAction, initial);
  const [draftState, draftAction, drafting] = useActionState(draftOwnerQuestionAnswerAction, draftInitial);
  const seed = suggestedDraft(preview.autoReply);
  const [answer, setAnswer] = useState(seed);

  useEffect(() => {
    if (draftState.draft) setAnswer(draftState.draft);
  }, [draftState.draft]);

  return (
    <div className="mt-2 space-y-2">
      <div className="rounded-[10px] border border-line bg-canvas px-3 py-2 text-xs leading-5">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Pregunta</p>
        <p className="mt-0.5 text-ink">{preview.question}</p>
        <p className="mt-1 text-[10px] text-muted">SKU {preview.sku}</p>
        {seed ? (
          <>
            <p className="mt-2 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Auto de ficha</p>
            <p className="mt-0.5 text-muted">{seed}</p>
          </>
        ) : preview.autoReply ? (
          <>
            <p className="mt-2 text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Auto</p>
            <p className="mt-0.5 text-muted">{preview.autoReply}</p>
          </>
        ) : null}
      </div>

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
    </div>
  );
}
