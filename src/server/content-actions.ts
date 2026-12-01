"use server";

import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { runSaveContentDraftAction } from "@/server/content-actions-save";
import type { SaveDraftState } from "@/server/content-actions-types";

export type { SaveDraftState } from "@/server/content-actions-types";

export async function saveContentDraftAction(_state: SaveDraftState, formData: FormData): Promise<SaveDraftState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite guardar borradores.", message: null };
  if (!hasPermission(access, "agents_manage")) {
    return { error: "Tu rol no permite guardar borradores de contenido.", message: null };
  }

  const policy = await evaluateAgentPolicy("AG-03");
  if (!policy.ok) {
    await recordAgentRun({
      agentId: "AG-03",
      status: "cancelled",
      summary: policy.reason,
      createdBy: access.user.id,
      actorName: access.actorName,
    });
    return { error: policy.reason, message: null };
  }

  return runSaveContentDraftAction(access, formData);
}
