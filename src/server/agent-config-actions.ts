"use server";

import { revalidatePath } from "next/cache";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { getPilotTenantId } from "@/server/tenant";
import {
  editableAgentConfigIds,
  type SaveAgentConfigState,
} from "@/server/agent-config-actions-ids";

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

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { error } = await supabase.from("agent_configs").upsert(
      {
        tenant_id: tenantId,
        agent_id: agentId,
        enabled,
        monthly_budget_cop: monthlyBudgetCop,
        notes:
          notes ||
          (enabled
            ? "Piloto: OpenAI si responde; si no, reglas o plantilla local."
            : "Apagado. OpenAI no se usa en este rol."),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "tenant_id,agent_id" },
    );

    if (error) {
      return {
        error:
          error.message.includes("schema cache") || error.message.includes("does not exist")
            ? "Falta la tabla agent_configs. Ejecuta supabase/migrations/004_agents.sql."
            : error.message,
        message: null,
      };
    }
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo guardar la configuración.",
      message: null,
    };
  }

  revalidatePath("/panel/agentes");
  return {
    error: null,
    message: `${agentId} guardado · ${enabled ? "activo" : "apagado"} · tope ${monthlyBudgetCop.toLocaleString("es-CO")} COP/mes.`,
  };
}
