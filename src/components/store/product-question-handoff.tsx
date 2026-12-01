"use client";

import type { PublicProduct } from "@/server/catalog-store";
import type { SendProductQuestionState } from "@/server/product-question-actions";

export function ProductQuestionHandoff({
  product,
  question,
  needsHandoff,
  handoffState,
  handoffAction,
  handoffPending,
}: {
  product: PublicProduct;
  question: string;
  needsHandoff: boolean;
  handoffState: SendProductQuestionState;
  handoffAction: (payload: FormData) => void;
  handoffPending: boolean;
}) {
  return (
    <>
      {needsHandoff && !handoffState.message ? (
        <form action={handoffAction} className="mt-2">
          <input type="hidden" name="sku" value={product.sku} />
          <input type="hidden" name="question" value={question.trim()} />
          <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
            <button
              type="submit"
              disabled={handoffPending || question.trim().length < 8}
              title="Enviarla deja la pregunta en la bandeja de la tienda. No crea pedido ni cobra."
              className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55"
            >
              {handoffPending ? "…" : "Enviar a la tienda"}
            </button>
          </nav>
        </form>
      ) : null}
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
