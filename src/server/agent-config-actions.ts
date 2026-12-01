"use server";

import { revalidatePath } from "next/cache";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { editableAgentConfigIds, type SaveAgentConfigState } from "@/server/agent-config-actions-ids";
import { agentConfigSavedMessage, parseAgentConfigForm } from "@/server/agent-config-actions-parse";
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

  const parsed = parseAgentConfigForm(formData);
  if (!editableAgentConfigIds.has(parsed.agentId)) {
    return { error: "Solo se puede editar presupuesto de P0-IA y AG-05…11 en este piloto.", message: null };
  }

  const failed = await upsertAgentConfig(parsed);
  if (failed) return failed;

  revalidatePath("/panel/agentes");
  return { error: null, message: agentConfigSavedMessage(parsed) };
}
