import { draftOwnerProductAnswer } from "@/server/agent-product-questions";
import { recordAgentRun } from "@/server/agent-runs";
import { getProductBySku } from "@/server/catalog-store";
import { draftQuestionInitial, type DraftQuestionAnswerState } from "@/server/approval-actions-types";

type Access = { user: { id: string }; actorName: string };

export async function draftOwnerAnswerForOpenQuestion(input: { access: Access; productSku: string; question: string }): Promise<DraftQuestionAnswerState> {
  const product = await getProductBySku(input.productSku);
  if (!product) return { ...draftQuestionInitial, error: `No se encontró la ficha ${input.productSku}.` };

  const { sku, title, description, highlights, answers, price, available, variants, sizeKind } = product;
  const result = await draftOwnerProductAnswer({ sku, title, description, highlights, answers, price, available, variants, sizeKind }, input.question);

  await recordAgentRun({
    agentId: "AG-05", status: "succeeded",
    summary: `Borrador dueño (${result.via}) · ${input.productSku} · ${input.question.slice(0, 80)}`,
    costEstimateCop: result.costEstimateCop, createdBy: input.access.user.id, actorName: input.access.actorName,
  });

  return {
    error: null, draft: result.text, via: result.via,
    message: `Borrador con ${result.via === "openai" ? "modelo" : "plantilla de la ficha"}. Revísalo antes de anotar.`,
  };
}
