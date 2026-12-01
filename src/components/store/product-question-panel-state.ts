"use client";
import { useActionState, useState, type FormEvent } from "react";
import type { PublicProduct } from "@/server/catalog-store";
import { answerProductQuestion, productQuestionNeedsHandoff } from "@/lib/product-answers";
import { sendProductQuestionAction } from "@/server/product-question-actions";
export function useProductQuestionState(product: PublicProduct) {
  const [question, setQuestion] = useState(""), [reply, setReply] = useState<string | null>(null);
  const [handoffState, handoffAction, handoffPending] = useActionState(sendProductQuestionAction, { error: null, message: null });
  const canAsk = Boolean(question.trim()), needsHandoff = Boolean(reply && productQuestionNeedsHandoff(reply));
  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (canAsk) setReply(answerProductQuestion(product, question));
  }
  return { question, setQuestion, reply, setReply, handoffState, handoffAction, handoffPending, canAsk, needsHandoff, ask };
}
