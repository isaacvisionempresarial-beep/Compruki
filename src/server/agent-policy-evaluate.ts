import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { monthStartIso, type AgentPolicy } from "@/server/agent-policy-types";
import {
  agentPolicyFromConfig,
  agentPolicyVerifyError,
} from "@/server/agent-policy-evaluate-checks";

const missingSchema = (message: string) =>
  message.includes("schema cache") || message.includes("does not exist");

/** Política por tenant: activación y tope mensual. Sin fila = permitido (piloto local). */
export async function evaluateAgentPolicy(agentId: string): Promise<AgentPolicy> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();

    const [{ data: config, error: configError }, { data: runs, error: runsError }] = await Promise.all([
      supabase
        .from("agent_configs")
        .select("enabled, monthly_budget_cop")
        .eq("tenant_id", tenantId)
        .eq("agent_id", agentId)
        .maybeSingle(),
      supabase
        .from("agent_runs")
        .select("cost_estimate_cop")
        .eq("tenant_id", tenantId)
        .eq("agent_id", agentId)
        .gte("created_at", monthStartIso()),
    ]);

    if (configError) {
      if (missingSchema(configError.message)) {
        return { ok: true, enabled: true, monthlyBudgetCop: 0, monthSpendCop: 0 };
      }
      return agentPolicyVerifyError(agentId, "config");
    }

    if (runsError && !missingSchema(runsError.message)) {
      return agentPolicyVerifyError(agentId, "spend");
    }

    const monthSpendCop = (runs ?? []).reduce(
      (sum, row) => sum + Math.max(0, Number(row.cost_estimate_cop) || 0),
      0,
    );

    if (!config) {
      return { ok: true, enabled: true, monthlyBudgetCop: 0, monthSpendCop };
    }

    return agentPolicyFromConfig({
      agentId,
      enabled: config.enabled === true,
      monthlyBudgetCop: Math.max(0, Number(config.monthly_budget_cop) || 0),
      monthSpendCop,
    });
  } catch {
    return agentPolicyVerifyError(agentId, "config");
  }
}
