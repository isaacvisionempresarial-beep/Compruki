"use server";

import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import type { ResolveApprovalState } from "@/server/approval-actions-types";
import { resolveDraft, resolveQuestion } from "@/server/approval-actions-resolve";

export async function resolvePendingApprovalAction(
  _state: ResolveApprovalState,
  formData: FormData,
): Promise<ResolveApprovalState> {
  const access = await assertPanelAccess();
  if (!access) return { error: "Tu sesión no permite resolver pendientes.", message: null };
  if (!hasPermission(access, "agents_manage")) {
    return { error: "Tu rol no permite aprobar o rechazar pendientes de agentes.", message: null };
  }

  const kind = String(formData.get("kind") ?? "").trim();
  const id = String(formData.get("id") ?? "").trim();
  const decision = String(formData.get("decision") ?? "").trim();

  if (!id || (decision !== "approve" && decision !== "reject")) {
    return { error: "Decisión no válida.", message: null };
  }

  if (kind === "borrador") {
    return resolveDraft(id, decision, access.user.id, access.actorName, access.role, formData);
  }
  if (kind === "pregunta") {
    return resolveQuestion(id, decision, access.user.id, access.actorName, access.role, formData);
  }

  return { error: "Este pendiente se resuelve en Pedidos o Clientes.", message: null };
}
