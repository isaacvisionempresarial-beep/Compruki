import { revalidatePath } from "next/cache";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { appendProductAnswerLine, applyApprovedContentDraft } from "@/server/catalog-store";
import { recordAgentRun } from "@/server/agent-runs";
import { getOpenProductQuestion, resolveProductQuestion } from "@/server/product-questions";
import { getPilotTenantId } from "@/server/tenant";
import type { ResolveApprovalState } from "@/server/approval-actions-types";

export async function resolveQuestion(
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

export async function resolveDraft(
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

function clipField(value: FormDataEntryValue | null, fallback: unknown, max: number) {
  const raw = typeof value === "string" ? value : fallback == null ? "" : String(fallback);
  return raw.trim().slice(0, max);
}


