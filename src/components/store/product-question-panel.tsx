"use client";

import { useActionState, useState, type FormEvent } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { answerProductQuestion, productQuestionNeedsHandoff } from "@/lib/product-answers";
import { sendProductQuestionAction } from "@/server/product-question-actions";
import { ProductQuestionAskForm } from "@/components/store/product-question-ask-form";
import { ProductQuestionHandoff } from "@/components/store/product-question-handoff";
import { ProductQuestionPanelIntro } from "@/components/store/product-question-panel-intro";

export function ProductQuestion({ product }: { product: PublicProduct }) {
  const [question, setQuestion] = useState(""), [reply, setReply] = useState<string | null>(null);
  const [handoffState, handoffAction, handoffPending] = useActionState(sendProductQuestionAction, { error: null, message: null });
  const canAsk = Boolean(question.trim()), needsHandoff = Boolean(reply && productQuestionNeedsHandoff(reply));

  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (canAsk) setReply(answerProductQuestion(product, question));
  }

  return (
    <section aria-labelledby="pregunta-producto">
      <ProductQuestionPanelIntro />
      <ProductQuestionAskForm question={question} setQuestion={setQuestion} setReply={setReply} canAsk={canAsk} onAsk={ask} />
      {reply ? <p role="status" className="mt-3 text-xs leading-5 whitespace-pre-line text-ink">{reply}</p> : null}
      <ProductQuestionHandoff product={product} question={question} needsHandoff={needsHandoff} handoffState={handoffState} handoffAction={handoffAction} handoffPending={handoffPending} />
    </section>
  );
}
