"use client";
import type { PublicProduct } from "@/server/catalog-store";
import type { SendProductQuestionState } from "@/server/product-question-actions";
import { ProductQuestionHandoffForm } from "@/components/store/product-question-handoff-form";
import { ProductQuestionHandoffStatus } from "@/components/store/product-question-handoff-status";
type Props = { product: PublicProduct; question: string; needsHandoff: boolean; handoffState: SendProductQuestionState; handoffAction: (payload: FormData) => void; handoffPending: boolean; };
export function ProductQuestionHandoff({ product, question, needsHandoff, handoffState, handoffAction, handoffPending }: Props) {
  return (
    <>
      {needsHandoff && !handoffState.message ? <ProductQuestionHandoffForm product={product} question={question} handoffAction={handoffAction} handoffPending={handoffPending} /> : null}
      <ProductQuestionHandoffStatus handoffState={handoffState} />
    </>
  );
}
