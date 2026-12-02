"use client";
import { ProductQuestionAskForm } from "@/components/store/product-question-ask-form";
import { ProductQuestionPanelIntro } from "@/components/store/product-question-panel-intro";
import type { useProductQuestionState } from "@/components/store/product-question-panel-state";
export function ProductQuestionPanelTop({ q }: { q: ReturnType<typeof useProductQuestionState> }) {
  return (
    <>
      <ProductQuestionPanelIntro />
      <ProductQuestionAskForm question={q.question} setQuestion={q.setQuestion} setReply={q.setReply} canAsk={q.canAsk} onAsk={q.ask} />
      {q.reply ? <p role="status" className="mt-3 text-xs leading-5 whitespace-pre-line text-ink">{q.reply}</p> : null}
    </>
  );
}
