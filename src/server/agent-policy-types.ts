export type AgentPolicyDenial = { ok: false; code: "disabled" | "over_budget"; reason: string };

export type AgentPolicyOk = { ok: true; enabled: boolean; monthlyBudgetCop: number; monthSpendCop: number };

export type AgentPolicy = AgentPolicyOk | AgentPolicyDenial;

export function monthStartIso() {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
}

export function agentDeniedRedirect(agentId: string, reason: string, extra: Record<string, string | undefined> = {}) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(extra)) if (value?.trim()) sp.set(key, value.trim());
  sp.set("agente", agentId); sp.set("agenteError", reason.slice(0, 280));
  return `/panel/agentes?${sp.toString()}`;
}
