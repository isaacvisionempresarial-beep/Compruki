"use client";

import { QuestionReviewResolveToolsReject } from "@/components/panel/question-review-resolve-tools-reject";

export function QuestionReviewResolveTools({ pending, answer, canApproveCatalog }: { pending: boolean; answer: string; canApproveCatalog: boolean; }) {
  return (
    <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button type="submit" name="decision" value="approve" title="Anotarla escribe en Respuestas. El precio y la publicación no cambian." disabled={pending || !canApproveCatalog || answer.trim().length < 4} className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55">
        {pending ? "…" : "Anotar en ficha"}
      </button>
      <QuestionReviewResolveToolsReject pending={pending} />
    </nav>
  );
}
