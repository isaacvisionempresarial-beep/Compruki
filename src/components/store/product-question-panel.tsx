"use client";
import type { PublicProduct } from "@/server/catalog-store";
import { ProductQuestionHandoff } from "@/components/store/product-question-handoff";
import { ProductQuestionPanelTop } from "@/components/store/product-question-panel-top";
import { useProductQuestionState } from "@/components/store/product-question-panel-state";
export function ProductQuestion({ product }: { product: PublicProduct }) {
  const q = useProductQuestionState(product);
  return (
    <section aria-labelledby="pregunta-producto">
      <ProductQuestionPanelTop q={q} />
      <ProductQuestionHandoff product={product} question={q.question} needsHandoff={q.needsHandoff} handoffState={q.handoffState} handoffAction={q.handoffAction} handoffPending={q.handoffPending} />
    </section>
  );
}
