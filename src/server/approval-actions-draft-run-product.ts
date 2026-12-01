import { draftOwnerProductAnswer } from "@/server/agent-product-questions";
import { recordAgentRun } from "@/server/agent-runs";
import { getProductBySku } from "@/server/catalog-store";
import {
  draftQuestionInitial,
  type DraftQuestionAnswerState,
} from "@/server/approval-actions-types";

type Access = { user: { id: string }; actorName: string };

export async function draftOwnerAnswerForOpenQuestion(input: {
  access: Access;
  productSku: string;
  question: string;
}): Promise<DraftQuestionAnswerState> {
  const product = await getProductBySku(input.productSku);
  if (!product) {
    return { ...draftQuestionInitial, error: `No se encontró la ficha ${input.productSku}.` };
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
    input.question,
  );

  await recordAgentRun({
    agentId: "AG-05",
    status: "succeeded",
    summary: `Borrador dueño (${result.via}) · ${input.productSku} · ${input.question.slice(0, 80)}`,
    costEstimateCop: result.costEstimateCop,
    createdBy: input.access.user.id,
    actorName: input.access.actorName,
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
