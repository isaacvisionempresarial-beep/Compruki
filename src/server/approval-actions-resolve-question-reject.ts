import { revalidatePath } from "next/cache";
import { recordAgentRun } from "@/server/agent-runs";
import { resolveProductQuestion } from "@/server/product-questions";
import type { ResolveApprovalState } from "@/server/approval-actions-types";

export async function rejectQuestion(
  id: string,
  userId: string,
  actorName: string,
  productSku: string,
  question: string,
): Promise<ResolveApprovalState> {
  const resolved = await resolveProductQuestion({
    id,
    status: "dismissed",
    resolvedBy: actorName,
  });
  if (resolved.error) return { error: resolved.error, message: null };

  await recordAgentRun({
    agentId: "AG-05",
    status: "cancelled",
    summary: `Pregunta descartada · ${productSku} · ${question.slice(0, 100)}`,
    createdBy: userId,
    actorName,
  });

  revalidatePath("/panel/agentes");
  revalidatePath("/panel");
  revalidatePath("/panel/catalogo");
  revalidatePath(`/panel/catalogo/${encodeURIComponent(productSku)}`);
  return { error: null, message: `Pregunta de ${productSku} descartada. La ficha no cambió.` };
}
