import { revalidatePath } from "next/cache";
import { appendProductAnswerLine } from "@/server/catalog-store";
import { recordAgentRun } from "@/server/agent-runs";
import { resolveProductQuestion } from "@/server/product-questions";
import type { ResolveApprovalState } from "@/server/approval-actions-types";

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

  await recordAgentRun({
    agentId: "AG-05",
    status: "succeeded",
    summary: `Pregunta respondida en ficha · ${productSku} · ${question.slice(0, 100)}`,
    createdBy: userId,
    actorName,
  });

  revalidatePath("/panel/agentes");
  revalidatePath("/panel");
  revalidatePath("/panel/catalogo");
  revalidatePath(`/panel/catalogo/${encodeURIComponent(productSku)}`);
  revalidatePath(`/tienda/producto/${encodeURIComponent(productSku)}`);
  return {
    error: null,
    message: `Respuesta anotada en ${productSku}. El precio y la publicación no cambiaron.`,
  };
}
