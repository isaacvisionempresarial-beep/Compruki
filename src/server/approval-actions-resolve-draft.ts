import { revalidatePath } from "next/cache";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { applyApprovedContentDraft } from "@/server/catalog-store";
import { recordAgentRun } from "@/server/agent-runs";
import { getPilotTenantId } from "@/server/tenant";
import type { ResolveApprovalState } from "@/server/approval-actions-types";

function clipDraftField(value: FormDataEntryValue | null, fallback: unknown, max: number) {
  const raw = typeof value === "string" ? value : fallback == null ? "" : String(fallback);
  return raw.trim().slice(0, max);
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

    const title = clipDraftField(formData.get("title"), current.title, 200);
    const body = clipDraftField(formData.get("body"), current.body, 4000);
    const cta = clipDraftField(formData.get("cta"), current.cta, 120);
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