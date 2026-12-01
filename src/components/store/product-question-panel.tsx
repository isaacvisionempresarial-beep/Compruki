"use client";

import { useActionState, useState, type FormEvent } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { answerProductQuestion, productQuestionNeedsHandoff } from "@/lib/product-answers";
import {
  sendProductQuestionAction,
  type SendProductQuestionState,
} from "@/server/product-question-actions";
import { ProductQuestionAskForm } from "@/components/store/product-question-ask-form";
import { ProductQuestionHandoff } from "@/components/store/product-question-handoff";
import { ProductQuestionPanelIntro } from "@/components/store/product-question-panel-intro";

const handoffInitial: SendProductQuestionState = { error: null, message: null };

export function ProductQuestion({ product }: { product: PublicProduct }) {
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState<string | null>(null);
  const [handoffState, handoffAction, handoffPending] = useActionState(sendProductQuestionAction, handoffInitial);
  const canAsk = Boolean(question.trim());
  const needsHandoff = Boolean(reply && productQuestionNeedsHandoff(reply));

  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canAsk) return;
    setReply(answerProductQuestion(product, question));
  }

  return (
    <section aria-labelledby="pregunta-producto">
      <ProductQuestionPanelIntro />
      <ProductQuestionAskForm
        question={question}
        setQuestion={setQuestion}
        setReply={setReply}
        canAsk={canAsk}
        onAsk={ask}
      />
      {reply ? (
        <p role="status" className="mt-3 text-xs leading-5 whitespace-pre-line text-ink">
          {reply}
        </p>
      ) : null}
      <ProductQuestionHandoff
        product={product}
        question={question}
        needsHandoff={needsHandoff}
        handoffState={handoffState}
        handoffAction={handoffAction}
        handoffPending={handoffPending}
      />
    </section>
  );
}
