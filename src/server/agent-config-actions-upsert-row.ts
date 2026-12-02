export type AgentConfigInput = { agentId: string; enabled: boolean; monthlyBudgetCop: number; notes: string };
export function agentConfigRow(tenantId: string, input: AgentConfigInput) {
  const defaultNotes = input.enabled ? "Piloto: OpenAI si responde; si no, reglas o plantilla local." : "Apagado. OpenAI no se usa en este rol.";
  return { tenant_id: tenantId, agent_id: input.agentId, enabled: input.enabled, monthly_budget_cop: input.monthlyBudgetCop, notes: input.notes || defaultNotes, updated_at: new Date().toISOString() };
}
export function agentConfigSaveError(message: string) {
  const missing = message.includes("schema cache") || message.includes("does not exist");
  return missing ? "Falta la tabla agent_configs. Ejecuta supabase/migrations/004_agents.sql." : message;
}
