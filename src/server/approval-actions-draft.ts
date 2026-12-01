"use server";

import { evaluateAgentPolicy } from "@/server/agent-policy";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import {
  draftQuestionInitial,
  type DraftQuestionAnswerState,
} from "@/server/approval-actions-types";
import { runDraftOwnerQuestionAnswer } from "@/server/approval-actions-draft-run";

/** AG-05 · genera borrador (OpenAI o plantilla) para una pregunta abierta. No anota en ficha. */
export async function draftOwnerQuestionAnswerAction(
  _state: DraftQuestionAnswerState,
  formData: FormData,
): Promise<DraftQuestionAnswerState> {
  const access = await assertPanelAccess();
  if (!access) return { ...draftQuestionInitial, error: "Tu sesión no permite generar borradores." };
  if (!hasPermission(access, "agents_manage")) {
    return { ...draftQuestionInitial, error: "Tu rol no permite generar borradores de agentes." };
  }

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return { ...draftQuestionInitial, error: "Falta la pregunta." };

  const policy = await evaluateAgentPolicy("AG-05");
  if (!policy.ok) return { ...draftQuestionInitial, error: policy.reason };

  return runDraftOwnerQuestionAnswer(access, id);
}
