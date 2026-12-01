"use client";
import type { PublicProduct } from "@/server/catalog-store";
import { ProductQuestionAskForm } from "@/components/store/product-question-ask-form";
import { ProductQuestionHandoff } from "@/components/store/product-question-handoff";
import { ProductQuestionPanelIntro } from "@/components/store/product-question-panel-intro";
import { useProductQuestionState } from "@/components/store/product-question-panel-state";
export function ProductQuestion({ product }: { product: PublicProduct }) {
  const { question, setQuestion, reply, setReply, handoffState, handoffAction, handoffPending, canAsk, needsHandoff, ask } = useProductQuestionState(product);
  return (
    <section aria-labelledby="pregunta-producto">
      <ProductQuestionPanelIntro />
      <ProductQuestionAskForm question={question} setQuestion={setQuestion} setReply={setReply} canAsk={canAsk} onAsk={ask} />
      {reply ? <p role="status" className="mt-3 text-xs leading-5 whitespace-pre-line text-ink">{reply}</p> : null}
      <ProductQuestionHandoff product={product} question={question} needsHandoff={needsHandoff} handoffState={handoffState} handoffAction={handoffAction} handoffPending={handoffPending} />
    </section>
  );
}
