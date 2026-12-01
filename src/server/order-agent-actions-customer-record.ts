import { recordAgentRun } from "@/server/agent-runs";
import type { generateCustomerMessageDraft } from "@/server/agent-customer-draft";

type CustomerDraft = Awaited<ReturnType<typeof generateCustomerMessageDraft>>;

export async function recordCustomerRun(draft: CustomerDraft, number: string, access: { user: { id: string }; actorName: string }) {
  await recordAgentRun({
    agentId: "AG-07", status: draft ? "succeeded" : "failed", costEstimateCop: draft?.costEstimateCop ?? 0,
    summary: draft
      ? [`Clientes ${draft.via === "openai" ? "openai" : "plantilla"}`, draft.orderNumber, draft.text.slice(0, 120), "no se envió"].join(" · ")
      : `Clientes · pedido ${number} no encontrado`,
    createdBy: access.user.id, actorName: access.actorName,
  });
}
