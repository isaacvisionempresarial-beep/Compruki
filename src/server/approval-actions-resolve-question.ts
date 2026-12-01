import { getOpenProductQuestion } from "@/server/product-questions";
import type { ResolveApprovalState } from "@/server/approval-actions-types";
import { approveQuestion } from "@/server/approval-actions-resolve-question-approve";
import { rejectQuestion } from "@/server/approval-actions-resolve-question-reject";

export async function resolveQuestion(
  id: string,
  decision: "approve" | "reject",
  userId: string,
  actorName: string,
  role: "owner" | "operator",
  formData: FormData,
): Promise<ResolveApprovalState> {
  if (decision === "approve" && role !== "owner") {
    return {
      error: "Solo el propietario puede anotar la respuesta en la ficha.",
      message: null,
    };
  }

  const open = await getOpenProductQuestion(id);
  if (!open) return { error: "Esa pregunta ya no está abierta.", message: null };

  if (decision === "reject") {
    return rejectQuestion(id, userId, actorName, open.productSku, open.question);
  }

  return approveQuestion(id, userId, actorName, open.productSku, open.question, formData);
}
