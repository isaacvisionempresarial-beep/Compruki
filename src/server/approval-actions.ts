"use server";

import { draftOwnerProductAnswer } from "@/server/agent-product-questions";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { getProductBySku } from "@/server/catalog-store";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
import { getOpenProductQuestion } from "@/server/product-questions";
import {
  draftQuestionInitial,
  type DraftQuestionAnswerState,
  type ResolveApprovalState,
} from "@/server/approval-actions-types";
import { resolveDraft, resolveQuestion } from "@/server/approval-actions-resolve";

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

  const open = await getOpenProductQuestion(id);
  if (!open) return { ...draftQuestionInitial, error: "Esa pregunta ya no está abierta." };

  const product = await getProductBySku(open.productSku);
  if (!product) {
    return { ...draftQuestionInitial, error: `No se encontró la ficha ${open.productSku}.` };
  }

  const result = await draftOwnerProductAnswer(
    {
      sku: product.sku,
      title: product.title,
      description: product.description,
      highlights: product.highlights,
      answers: product.answers,
      price: product.price,
      available: product.available,
      variants: product.variants,
      sizeKind: product.sizeKind,
    },
    open.question,
  );

  await recordAgentRun({
    agentId: "AG-05",
    status: "succeeded",
    summary: `Borrador dueño (${result.via}) · ${open.productSku} · ${open.question.slice(0, 80)}`,
    costEstimateCop: result.costEstimateCop,
    createdBy: access.user.id,
    actorName: access.actorName,
  });

  return {
    error: null,
    draft: result.text,
    via: result.via,
    message:
      result.via === "openai"
        ? "Borrador con modelo. Revísalo antes de anotar."
        : "Borrador con plantilla de la ficha. Revísalo antes de anotar.",
  };
}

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

export type { DraftQuestionAnswerState, ResolveApprovalState } from "@/server/approval-actions-types";
