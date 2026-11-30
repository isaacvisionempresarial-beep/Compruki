"use server";

import { revalidatePath } from "next/cache";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { draftOwnerProductAnswer } from "@/server/agent-product-questions";
import { evaluateAgentPolicy } from "@/server/agent-policy";
import { recordAgentRun } from "@/server/agent-runs";
import { appendProductAnswerLine, applyApprovedContentDraft, getProductBySku } from "@/server/catalog-store";
import { assertPanelAccess } from "@/server/panel-auth";
import { getOpenProductQuestion, resolveProductQuestion } from "@/server/product-questions";
import { getPilotTenantId } from "@/server/tenant";

export type ResolveApprovalState = { error: string | null; message: string | null };

export type DraftQuestionAnswerState = {
  error: string | null;
  draft: string | null;
  via: "openai" | "plantilla" | null;
  message: string | null;
};

const draftQuestionInitial: DraftQuestionAnswerState = {
  error: null,
  draft: null,
  via: null,
  message: null,
};

/** AG-05 · genera borrador (OpenAI o plantilla) para una pregunta abierta. No anota en ficha. */
export async function draftOwnerQuestionAnswerAction(
  _state: DraftQuestionAnswerState,
  formData: FormData,
): Promise<DraftQuestionAnswerState> {
  const access = await assertPanelAccess();
  if (!access) return { ...draftQuestionInitial, error: "Tu sesión no permite generar borradores." };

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

  const kind = String(formData.get("kind") ?? "").trim();
  const id = String(formData.get("id") ?? "").trim();
  const decision = String(formData.get("decision") ?? "").trim();

  if (!id || (decision !== "approve" && decision !== "reject")) {
    return { error: "Decisión no válida.", message: null };
  }

  if (kind === "borrador") {
    return resolveDraft(id, decision, access.user.id, access.actorName, access.role, formData);
  }
  if (kind === "agente") {
    return resolveAgentRun(id, decision, access.user.id, access.actorName, access.role);
  }
  if (kind === "pregunta") {
    return resolveQuestion(id, decision, access.user.id, access.actorName, access.role, formData);
  }

  return { error: "Este pendiente se resuelve en Pedidos.", message: null };
}

async function resolveQuestion(
  id: string,
  decision: "approve" | "reject",
  userId: string,
  actorName: string,
  role: "owner" | "operator",
  formData: FormData,
): Promise<ResolveApprovalState> {
  if (decision === "approve" && role !== "owner") {
    return {
      error: "Solo el propietario puede anotar la respuesta en la ficha.",
      message: null,
    };
  }

  const open = await getOpenProductQuestion(id);
  if (!open) return { error: "Esa pregunta ya no está abierta.", message: null };

  if (decision === "reject") {
    const resolved = await resolveProductQuestion({
      id,
      status: "dismissed",
      resolvedBy: actorName,
    });
    if (resolved.error) return { error: resolved.error, message: null };

    await recordAgentRun({
      agentId: "AG-05",
      status: "cancelled",
      summary: `Pregunta descartada · ${open.productSku} · ${open.question.slice(0, 100)}`,
      createdBy: userId,
      actorName,
    });

    revalidatePath("/panel/agentes");
    revalidatePath("/panel");
    revalidatePath("/panel/catalogo");
    revalidatePath(`/panel/catalogo/${encodeURIComponent(open.productSku)}`);
    return { error: null, message: `Pregunta de ${open.productSku} descartada. La ficha no cambió.` };
  }

  const answer = String(formData.get("answer") ?? "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 400);
  if (answer.length < 4) {
    return { error: "Escribe la respuesta que quieres anotar en Respuestas de la ficha.", message: null };
  }

  const line = `P: ${open.question}\nR: ${answer}`.slice(0, 400);
  const applied = await appendProductAnswerLine(open.productSku, line, actorName);
  if (applied.error || !applied.product) {
    return { error: applied.error ?? "No se pudo anotar en el catálogo.", message: null };
  }

  const resolved = await resolveProductQuestion({
    id,
    status: "answered",
    answeredLine: line,
    resolvedBy: actorName,
  });
  if (resolved.error) {
    return {
      error: `Se anotó en la ficha, pero no se cerró la bandeja: ${resolved.error}`,
      message: null,
    };
  }

  await recordAgentRun({
    agentId: "AG-05",
    status: "succeeded",
    summary: `Pregunta respondida en ficha · ${open.productSku} · ${open.question.slice(0, 100)}`,
    createdBy: userId,
    actorName,
  });

  revalidatePath("/panel/agentes");
  revalidatePath("/panel");
  revalidatePath("/panel/catalogo");
  revalidatePath(`/panel/catalogo/${encodeURIComponent(open.productSku)}`);
  revalidatePath(`/tienda/producto/${encodeURIComponent(open.productSku)}`);
  return {
    error: null,
    message: `Respuesta anotada en ${open.productSku}. El precio y la publicación no cambiaron.`,
  };
}

async function resolveDraft(
  id: string,
  decision: "approve" | "reject",
  userId: string,
  actorName: string,
  role: "owner" | "operator",
  formData: FormData,
): Promise<ResolveApprovalState> {
  if (decision === "approve" && role !== "owner") {
    return {
      error: "Solo el propietario puede aprobar un borrador y escribirlo en el catálogo.",
      message: null,
    };
  }

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data: current, error: loadError } = await supabase
      .from("content_drafts")
      .select("id, product_sku, channel, title, body, cta")
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("review_status", "pending")
      .maybeSingle();

    if (loadError) {
      return {
        error:
          loadError.message.includes("review_status") || loadError.message.includes("schema cache")
            ? "Falta review_status. Ejecuta supabase/migrations/007_content_draft_review.sql."
            : loadError.message,
        message: null,
      };
    }
    if (!current) return { error: "Ese borrador ya no está pendiente.", message: null };

    const title = clipField(formData.get("title"), current.title, 200);
    const body = clipField(formData.get("body"), current.body, 4000);
    const cta = clipField(formData.get("cta"), current.cta, 120);
    const edited = title !== String(current.title ?? "") || body !== String(current.body ?? "") || cta !== String(current.cta ?? "");

    if (decision === "approve" && !title.trim() && !body.trim()) {
      return { error: "El borrador necesita título o cuerpo para escribirse en el catálogo.", message: null };
    }

    const reviewStatus = decision === "approve" ? "approved" : "rejected";
    const reviewedBy = actorName.slice(0, 120);
    const reviewedAt = new Date().toISOString();
    let { data, error } = await supabase
      .from("content_drafts")
      .update({
        review_status: reviewStatus,
        title,
        body,
        cta,
        reviewed_by: reviewedBy,
        reviewed_at: reviewedAt,
      })
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("review_status", "pending")
      .select("id, product_sku, channel, title, body, cta")
      .maybeSingle();

    if (error && (error.message.includes("reviewed_by") || error.message.includes("reviewed_at"))) {
      const retry = await supabase
        .from("content_drafts")
        .update({
          review_status: reviewStatus,
          title,
          body,
          cta,
        })
        .eq("tenant_id", tenantId)
        .eq("id", id)
        .eq("review_status", "pending")
        .select("id, product_sku, channel, title, body, cta")
        .maybeSingle();
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      return {
        error:
          error.message.includes("review_status") || error.message.includes("schema cache")
            ? "Falta review_status. Ejecuta supabase/migrations/007_content_draft_review.sql."
            : error.message,
        message: null,
      };
    }
    if (!data) return { error: "Ese borrador ya no está pendiente.", message: null };

    const channel = String(data.channel) as "ficha" | "anuncio" | "whatsapp";
    let applyNote = "";
    if (decision === "approve") {
      const applied = await applyApprovedContentDraft(
        {
          sku: String(data.product_sku),
          channel,
          title,
          body,
          cta,
        },
        actorName,
      );
      if (applied.error) {
        await supabase
          .from("content_drafts")
          .update({ review_status: "pending" })
          .eq("tenant_id", tenantId)
          .eq("id", id);
        return { error: `Aprobado en bandeja falló al escribir catálogo: ${applied.error}`, message: null };
      }
      applyNote = !applied.applied
        ? "El catálogo ya tenía ese texto."
        : channel === "ficha"
          ? "Aplicado a título y descripción."
          : channel === "anuncio"
            ? "Aplicado a destacados."
            : "Aplicado a respuestas / WhatsApp.";
      applyNote = `${applyNote} El precio y la publicación no cambiaron.`;
      if (applied.applied) {
        revalidatePath("/panel/catalogo");
        revalidatePath(`/panel/catalogo/${encodeURIComponent(String(data.product_sku))}`);
        revalidatePath("/tienda");
      }
    }

    const editNote = edited ? " · texto editado en bandeja" : "";
    await recordAgentRun({
      agentId: "AG-03",
      status: decision === "approve" ? "succeeded" : "cancelled",
      summary:
        decision === "approve"
          ? `Borrador aprobado · ${data.product_sku} · ${data.channel} · ${applyNote}${editNote}`
          : `Borrador rechazado · ${data.product_sku} · ${data.channel}${editNote}`,
      createdBy: userId,
      actorName,
    });

    revalidatePath("/panel/agentes");
    revalidatePath("/panel");
    return {
      error: null,
      message:
        decision === "approve"
          ? `Borrador ${data.channel} de ${data.product_sku} aprobado. ${applyNote}${edited ? " Se usó el texto editado." : ""}`
          : `Borrador ${data.channel} de ${data.product_sku} rechazado.`,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo resolver el borrador.",
      message: null,
    };
  }
}

async function resolveAgentRun(
  id: string,
  decision: "approve" | "reject",
  userId: string,
  actorName: string,
  role: "owner" | "operator",
): Promise<ResolveApprovalState> {
  if (decision === "approve" && role !== "owner") {
    return { error: "Solo el propietario puede aprobar una corrida.", message: null };
  }

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const { data: current, error: loadError } = await supabase
      .from("agent_runs")
      .select("id, agent_id, summary")
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "awaiting_approval")
      .maybeSingle();

    if (loadError) return { error: loadError.message, message: null };
    if (!current) return { error: "Esa corrida ya no está en espera de aprobación.", message: null };

    const prefix = decision === "approve" ? "Aprobado humano" : "Rechazado humano";
    const baseSummary = typeof current.summary === "string" ? current.summary : "";
    const nextStatus = decision === "approve" ? "succeeded" : "cancelled";
    const { error } = await supabase
      .from("agent_runs")
      .update({
        status: nextStatus,
        summary: `${prefix} · ${baseSummary}`.slice(0, 2000),
      })
      .eq("id", id)
      .eq("tenant_id", tenantId)
      .eq("status", "awaiting_approval");

    if (error) return { error: error.message, message: null };

    await recordAgentRun({
      agentId: "AG-01",
      status: decision === "approve" ? "succeeded" : "cancelled",
      summary: `${prefix} · corrida ${current.agent_id} (${id.slice(0, 8)})`,
      createdBy: userId,
      actorName,
    });

    revalidatePath("/panel/agentes");
    revalidatePath("/panel");
    return {
      error: null,
      message:
        decision === "approve"
          ? `Corrida ${current.agent_id} aprobada.`
          : `Corrida ${current.agent_id} rechazada.`,
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo resolver la corrida.",
      message: null,
    };
  }
}

function clipField(value: FormDataEntryValue | null, fallback: unknown, max: number) {
  const raw = typeof value === "string" ? value : fallback == null ? "" : String(fallback);
  return raw.trim().slice(0, max);
}
