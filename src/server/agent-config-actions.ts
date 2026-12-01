"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  editableAgentConfigIds,
  type SaveAgentConfigState,
} from "@/server/agent-config-actions-ids";
import { upsertAgentConfig } from "@/server/agent-config-actions-upsert";

export type { SaveAgentConfigState } from "@/server/agent-config-actions-ids";

export async function saveAgentConfigAction(
  _state: SaveAgentConfigState,
  formData: FormData,
): Promise<SaveAgentConfigState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite guardar la configuración.", message: null };
  if (!hasPermission(access, "agents_manage")) {
    return { error: "Tu rol no permite cambiar activación y presupuesto.", message: null };
  }

  const agentId = String(formData.get("agentId") ?? "").trim().toUpperCase();
  if (!editableAgentConfigIds.has(agentId)) {
    return { error: "Solo se puede editar presupuesto de P0-IA y AG-05…11 en este piloto.", message: null };
  }

  const enabled = formData.get("enabled") === "on" || formData.get("enabled") === "true";
  const rawBudget = String(formData.get("monthlyBudgetCop") ?? "0").replace(/\D/g, "");
  const monthlyBudgetCop = Math.min(50_000_000, Math.max(0, Number(rawBudget) || 0));
  const notes = String(formData.get("notes") ?? "").trim().slice(0, 500);

  const failed = await upsertAgentConfig({ agentId, enabled, monthlyBudgetCop, notes });
  if (failed) return failed;

  revalidatePath("/panel/agentes");
  return {
    error: null,
    message: `${agentId} guardado · ${enabled ? "activo" : "apagado"} · tope ${monthlyBudgetCop.toLocaleString("es-CO")} COP/mes.`,
  };
}
