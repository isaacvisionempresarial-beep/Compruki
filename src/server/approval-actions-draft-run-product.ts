import { draftOwnerProductAnswer } from "@/server/agent-product-questions";
import { getProductBySku } from "@/server/catalog-store";
import { draftQuestionInitial, type DraftQuestionAnswerState } from "@/server/approval-actions-types";
import { recordOwnerDraftRun } from "@/server/approval-actions-draft-run-product-record";
type Access = { user: { id: string }; actorName: string };
export async function draftOwnerAnswerForOpenQuestion(input: { access: Access; productSku: string; question: string }): Promise<DraftQuestionAnswerState> {
  const product = await getProductBySku(input.productSku);
  if (!product) return { ...draftQuestionInitial, error: `No se encontró la ficha ${input.productSku}.` };
  const { sku, title, description, highlights, answers, price, available, variants, sizeKind } = product;
  const result = await draftOwnerProductAnswer({ sku, title, description, highlights, answers, price, available, variants, sizeKind }, input.question);
  await recordOwnerDraftRun(input.access, input.productSku, input.question, result);
  return { error: null, draft: result.text, via: result.via, message: `Borrador con ${result.via === "openai" ? "modelo" : "plantilla de la ficha"}. Revísalo antes de anotar.` };
}
