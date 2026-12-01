import { revalidatePath } from "next/cache";
import { recordAgentRun } from "@/server/agent-runs";
import type { ResolveApprovalState } from "@/server/approval-actions-types";

export async function recordResolvedDraftRun(input: {
  decision: "approve" | "reject";
  userId: string;
  actorName: string;
  productSku: string;
  channel: string;
  applyNote: string;
  edited: boolean;
}): Promise<ResolveApprovalState> {
  const { decision, userId, actorName, productSku, channel, applyNote, edited } = input;
  const editNote = edited ? " · texto editado en bandeja" : "";
  await recordAgentRun({
    agentId: "AG-03",
    status: decision === "approve" ? "succeeded" : "cancelled",
    summary:
      decision === "approve"
        ? `Borrador aprobado · ${productSku} · ${channel} · ${applyNote}${editNote}`
        : `Borrador rechazado · ${productSku} · ${channel}${editNote}`,
    createdBy: userId,
    actorName,
  });

  revalidatePath("/panel/agentes");
  revalidatePath("/panel");
  return {
    error: null,
    message:
      decision === "approve"
        ? `Borrador ${channel} de ${productSku} aprobado. ${applyNote}${edited ? " Se usó el texto editado." : ""}`
        : `Borrador ${channel} de ${productSku} rechazado.`,
  };
}
