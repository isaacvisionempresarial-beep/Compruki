"use server";

import { draftOwnerProductAnswer } from "@/server/agent-product-questions";
import { recordAgentRun } from "@/server/agent-runs";
import { getProductBySku } from "@/server/catalog-store";
import { getOpenProductQuestion } from "@/server/product-questions";
import {
  draftQuestionInitial,
  type DraftQuestionAnswerState,
} from "@/server/approval-actions-types";

type Access = { user: { id: string }; actorName: string };

export async function runDraftOwnerQuestionAnswer(
  access: Access,
  id: string,
): Promise<DraftQuestionAnswerState> {
  const open = await getOpenProductQuestion(id);
  if (!open) return { ...draftQuestionInitial, error: "Esa pregunta ya no está abierta." };

  const product = await getProductBySku(open.productSku);
  if (!product) {
    return { ...draftQuestionInitial, error: `No se encontró la ficha ${open.productSku}.` };
  }

  const result = await draftOwnerProductAnswer(
    {
      sku: product.sku,
      title: product.title,
      description: product.description,
      highlights: product.highlights,
      answers: product.answers,
      price: product.price,
      available: product.available,
      variants: product.variants,
      sizeKind: product.sizeKind,
    },
    open.question,
  );

  await recordAgentRun({
    agentId: "AG-05",
    status: "succeeded",
    summary: `Borrador dueño (${result.via}) · ${open.productSku} · ${open.question.slice(0, 80)}`,
    costEstimateCop: result.costEstimateCop,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  return {
    error: null,
    draft: result.text,
    via: result.via,
    message:
      result.via === "openai"
        ? "Borrador con modelo. Revísalo antes de anotar."
        : "Borrador con plantilla de la ficha. Revísalo antes de anotar.",
  };
}
