import { appendProductAnswerLine } from "@/server/catalog-store";
import { resolveProductQuestion } from "@/server/product-questions";
import type { ResolveApprovalState } from "@/server/approval-actions-types";
import { finishApprovedQuestion } from "@/server/approval-actions-resolve-question-approve-finish";

export async function approveQuestion(
  id: string,
  userId: string,
  actorName: string,
  productSku: string,
  question: string,
  formData: FormData,
): Promise<ResolveApprovalState> {
  const answer = String(formData.get("answer") ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 400);
  if (answer.length < 4) {
    return { error: "Escribe la respuesta que quieres anotar en Respuestas de la ficha.", message: null };
  }

  const line = `P: ${question}\nR: ${answer}`.slice(0, 400);
  const applied = await appendProductAnswerLine(productSku, line, actorName);
  if (applied.error || !applied.product) {
    return { error: applied.error ?? "No se pudo anotar en el catálogo.", message: null };
  }

  const resolved = await resolveProductQuestion({
    id,
    status: "answered",
    answeredLine: line,
    resolvedBy: actorName,
  });
  if (resolved.error) {
    return {
      error: `Se anotó en la ficha, pero no se cerró la bandeja: ${resolved.error}`,
      message: null,
    };
  }

  return finishApprovedQuestion({ userId, actorName, productSku, question });
}
