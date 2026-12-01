import { recordAgentRun } from "@/server/agent-runs";
import type { generateSupportDraft } from "@/server/agent-support-draft";

type SupportDraft = Awaited<ReturnType<typeof generateSupportDraft>>;

export async function recordSupportRun(draft: SupportDraft, number: string, who: { createdBy: string; actorName: string }) {
  const via = draft?.via === "openai" ? "openai" : "plantilla";
  await recordAgentRun({
    agentId: "AG-09", status: draft ? "succeeded" : "failed", costEstimateCop: draft?.costEstimateCop ?? 0,
    summary: draft
      ? [`Posventa ${via}`, draft.orderNumber, ...draft.bullets.slice(0, 2), "no resolvió solo"].join(" · ")
      : `Posventa · pedido ${number} no encontrado`,
    ...who,
  });
}
