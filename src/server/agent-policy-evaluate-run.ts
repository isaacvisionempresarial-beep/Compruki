import { getPilotTenantId } from "@/server/tenant";
import type { AgentPolicy } from "@/server/agent-policy-types";
import { agentPolicyFromConfig, agentPolicyVerifyError } from "@/server/agent-policy-evaluate-checks";
import { fetchAgentPolicyRows } from "@/server/agent-policy-evaluate-fetch";

const missingSchema = (message: string) => message.includes("schema cache") || message.includes("does not exist");

export async function runEvaluateAgentPolicy(agentId: string): Promise<AgentPolicy> {
  const { config, configError, runs, runsError } = await fetchAgentPolicyRows(await getPilotTenantId(), agentId);

  if (configError) return missingSchema(configError.message) ? { ok: true, enabled: true, monthlyBudgetCop: 0, monthSpendCop: 0 } : agentPolicyVerifyError(agentId, "config");
  if (runsError && !missingSchema(runsError.message)) return agentPolicyVerifyError(agentId, "spend");
  const monthSpendCop = (runs ?? []).reduce((sum, row) => sum + Math.max(0, Number(row.cost_estimate_cop) || 0), 0);
  if (!config) return { ok: true, enabled: true, monthlyBudgetCop: 0, monthSpendCop };
  return agentPolicyFromConfig({ agentId, enabled: config.enabled === true, monthlyBudgetCop: Math.max(0, Number(config.monthly_budget_cop) || 0), monthSpendCop });
}
