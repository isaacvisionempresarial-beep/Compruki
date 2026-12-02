import { redirect } from "next/navigation";
import { agentDeniedRedirect, evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { generateSaasGuide } from "@/server/agent-saas-guide";
import type { SaasGuideFilters } from "@/server/agent-panel-actions-saas-filters";
export async function runSaasGuide(access: { user: { id: string }; actorName: string; tenantName: string }, filters: SaasGuideFilters) {
  const who = { createdBy: access.user.id, actorName: access.actorName }, policy = await evaluateAgentPolicy("AG-10");
  if (!policy.ok) {
    await recordAgentRun({ agentId: "AG-10", status: "cancelled", summary: policy.reason, ...who });
    redirect(agentDeniedRedirect("AG-10", policy.reason, filters));
  }
  const guide = await generateSaasGuide(access.tenantName);
  await recordAgentRun({ agentId: "AG-10", status: "succeeded", costEstimateCop: guide.costEstimateCop, summary: [`SaaS ${guide.via === "openai" ? "openai" : "plantilla"}`, guide.scoreLabel, guide.nextFocus.slice(0, 120), "no abrió ticket"].join(" · "), ...who });
}
