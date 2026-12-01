import { revalidatePath } from "next/cache";
import { recordAgentRun } from "@/server/agent-runs";
import type { ResolveApprovalState } from "@/server/approval-actions-types";

export async function finishApprovedQuestion(input: {
  userId: string;
  actorName: string;
  productSku: string;
  question: string;
}): Promise<ResolveApprovalState> {
  await recordAgentRun({
    agentId: "AG-05",
    status: "succeeded",
    summary: `Pregunta respondida en ficha · ${input.productSku} · ${input.question.slice(0, 100)}`,
    createdBy: input.userId,
    actorName: input.actorName,
  });

  revalidatePath("/panel/agentes");
  revalidatePath("/panel");
  revalidatePath("/panel/catalogo");
  revalidatePath(`/panel/catalogo/${encodeURIComponent(input.productSku)}`);
  revalidatePath(`/tienda/producto/${encodeURIComponent(input.productSku)}`);
  return {
    error: null,
    message: `Respuesta anotada en ${input.productSku}. El precio y la publicación no cambiaron.`,
  };
}
