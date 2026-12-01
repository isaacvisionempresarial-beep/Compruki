"use client";
import type { PublicProduct } from "@/server/catalog-store";
type Props = { product: PublicProduct; question: string; handoffAction: (payload: FormData) => void; handoffPending: boolean };
export function ProductQuestionHandoffForm({ product, question, handoffAction, handoffPending }: Props) {
  return (
    <form action={handoffAction} className="mt-2">
      <input type="hidden" name="sku" value={product.sku} /><input type="hidden" name="question" value={question.trim()} />
      <nav aria-label="Herramientas" className="flex flex-wrap items-center gap-2"><span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
        <button type="submit" disabled={handoffPending || question.trim().length < 8} title="Enviarla deja la pregunta en la bandeja de la tienda. No crea pedido ni cobra."
          className="inline-flex h-9 w-full items-center justify-center sm:w-auto sm:min-w-56 rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-55">{handoffPending ? "…" : "Enviar a la tienda"}</button>
      </nav>
    </form>
  );
}
