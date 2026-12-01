import { generateCampaignDraft } from "@/server/agent-campaign-draft";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { agentesRedirect } from "@/server/agent-panel-actions-shared";

type Filters = { q: string; categoria: string; sku: string };

/** Corre AG-08 y devuelve la URL de redirección. */
export async function runCampaignDraft(campanaSku: string, filters: Filters, who: { createdBy: string; actorName: string }) {
  const policy = await evaluateAgentPolicy("AG-08");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-08", status: "cancelled", summary: policy.reason, ...who });
    return agentDeniedRedirect("AG-08", policy.reason, { ...filters, campanaSku });
  }
  const draft = await generateCampaignDraft(campanaSku);
  const summary = draft
    ? `Publicidad ${draft.via === "openai" ? "openai" : "plantilla"} · ${draft.sku} · ${draft.headline.slice(0, 80)} · no compró anuncios ni publicó`
    : `Publicidad · SKU ${campanaSku} no encontrado en catálogo local`;
  await recordAgentRun({ agentId: "AG-08", status: draft ? "succeeded" : "failed", costEstimateCop: draft?.costEstimateCop ?? 0, summary, ...who });
  return agentesRedirect({ ...filters, campanaSku, campana: "1" });
}
