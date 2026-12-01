export function parseAgentConfigForm(formData: FormData) {
  const agentId = String(formData.get("agentId") ?? "").trim().toUpperCase();
  const enabled = formData.get("enabled") === "on" || formData.get("enabled") === "true";
  const rawBudget = String(formData.get("monthlyBudgetCop") ?? "0").replace(/\D/g, "");
  const monthlyBudgetCop = Math.min(50_000_000, Math.max(0, Number(rawBudget) || 0));
  const notes = String(formData.get("notes") ?? "").trim().slice(0, 500);
  return { agentId, enabled, monthlyBudgetCop, notes };
}

export function agentConfigSavedMessage(input: { agentId: string; enabled: boolean; monthlyBudgetCop: number }) {
  const { agentId, enabled, monthlyBudgetCop } = input;
  return `${agentId} guardado · ${enabled ? "activo" : "apagado"} · tope ${monthlyBudgetCop.toLocaleString("es-CO")} COP/mes.`;
}
