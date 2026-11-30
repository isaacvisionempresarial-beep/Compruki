import { isFollowupStageId, normalizeFollowupStage, type FollowupStageId } from "@/lib/crm-pipeline";
import { normalizeCrmPhone, shouldInheritConversationAssignee, shouldInheritConversationStage } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import { normalizeWaPhone } from "@/server/whatsapp/connection";
import { createFollowup } from "@/server/followups-mutate";
import {
  mapRow,
  missingCrmProColumn,
  missingStageColumn,
  missingTable,
  phoneCandidates,
  syncInboxAssigneeByPhone,
  syncInboxStageByPhone,
  type SyncResult,
} from "@/server/followups-core";

export async function advancePipelineOnCustomerReply(input: {
  tenantId: string;
  phone: string;
}) {
  const phones = phoneCandidates(input.phone);
  if (phones.length === 0) return;
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  await supabase
    .from("whatsapp_conversations")
    .update({ pipeline_stage: "negociacion", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .in("phone", phones)
    .in("pipeline_stage", ["nuevo", "contactar", "espera"]);

  await supabase
    .from("followup_tasks")
    .update({ stage: "negociacion", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", phones)
    .in("stage", ["nuevo", "contactar", "espera"]);
}

/** Si escribimos primero, Lead/Contactar → En espera. */
export async function advancePipelineOnOperatorOutbound(input: {
  tenantId: string;
  phone: string;
}) {
  const phones = phoneCandidates(input.phone);
  if (phones.length === 0) return;
  const supabase = createAdminSupabase();
  const now = new Date().toISOString();
  await supabase
    .from("whatsapp_conversations")
    .update({ pipeline_stage: "espera", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .in("phone", phones)
    .in("pipeline_stage", ["nuevo", "contactar"]);

  await supabase
    .from("followup_tasks")
    .update({ stage: "espera", updated_at: now })
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", phones)
    .in("stage", ["nuevo", "contactar"]);
}

/** Crea Lead solo si no hay seguimiento abierto para ese celular (webhook Inbox → CRM). */
export async function ensureLeadFromInbound(input: {
  tenantId: string;
  phone: string;
  customerName?: string;
  preview?: string;
}): Promise<{ created: boolean }> {
  const phone = normalizeCrmPhone(input.phone);
  const waPhone = normalizeWaPhone(input.phone) || phone;
  if (phone.length < 7 && (!waPhone || waPhone.length < 7)) return { created: false };

  const candidates = new Set<string>();
  if (phone) candidates.add(phone);
  if (waPhone) {
    candidates.add(waPhone);
    if (waPhone.startsWith("57") && waPhone.length === 12) candidates.add(waPhone.slice(2));
    if (waPhone.length === 10 && waPhone.startsWith("3")) candidates.add(`57${waPhone}`);
  }

  try {
    const supabase = createAdminSupabase();
    const { data: existing } = await supabase
      .from("followup_tasks")
      .select("id, phone")
      .eq("tenant_id", input.tenantId)
      .eq("status", "open")
      .in("phone", [...candidates])
      .limit(1);

    await advancePipelineOnCustomerReply({
      tenantId: input.tenantId,
      phone: phone.length >= 7 ? phone : waPhone!,
    }).catch(() => undefined);

    if (existing && existing.length > 0) return { created: false };

    // No usar saludos cortos ("Hola", "Hols", etc.) como nota CRM permanente.
    const preview = (input.preview?.trim() || "").replace(/\s+/g, " ").slice(0, 400);
    const greetingOnly = /^(hola|hols|buenas|buen[oa]s?\s+d[ií]as?|hey|hi|ok|listo|si|sí)[\s!.?]*$/i.test(
      preview,
    );
    const note =
      !preview || preview.length < 8 || greetingOnly
        ? "Mensaje entrante por WhatsApp"
        : preview;
    const result = await createFollowup({
      phone: phone.length >= 7 ? phone : waPhone!,
      customerName: (input.customerName || "").trim().slice(0, 120),
      note,
      stage: "nuevo",
      priority: "normal",
      createdBy: "whatsapp-inbound",
    });
    return { created: !result.error };
  } catch {
    return { created: false };
  }
}

export async function syncOpenFollowupsFromConversation(input: {
  tenantId: string;
  phone: string;
  assignedTo?: string;
  stage?: FollowupStageId;
  /** Dueño previo del chat; con assignScope soft solo se tocan libres o de este dueño. */
  previousAssignedTo?: string;
  assignScope?: "all" | "soft";
  /** Etapa previa del chat; con stageScope soft solo se tocan seguimientos en esa etapa. */
  previousStage?: FollowupStageId;
  stageScope?: "all" | "soft";
}): Promise<SyncResult> {
  try {
    const phones = phoneCandidates(input.phone);
    if (phones.length === 0) return { error: null };

    const patch: Record<string, unknown> = {};
    if (input.assignedTo !== undefined) patch.assigned_to = input.assignedTo.trim().slice(0, 80);
    if (input.stage && isFollowupStageId(input.stage)) patch.stage = input.stage;
    if (Object.keys(patch).length === 0) return { error: null };

    const supabase = createAdminSupabase();
    const softAssign =
      input.assignedTo !== undefined && (input.assignScope ?? "all") === "soft";
    const softStage =
      Boolean(input.stage && isFollowupStageId(input.stage)) &&
      (input.stageScope ?? "all") === "soft";

    if (softAssign || softStage) {
      const listed = await supabase
        .from("followup_tasks")
        .select("id, assigned_to, stage")
        .eq("tenant_id", input.tenantId)
        .eq("status", "open")
        .in("phone", phones);
      if (listed.error) {
        if (missingCrmProColumn(listed.error.message) && patch.stage && !softStage) {
          const fallback = await supabase
            .from("followup_tasks")
            .update({ stage: patch.stage })
            .eq("tenant_id", input.tenantId)
            .eq("status", "open")
            .in("phone", phones);
          if (fallback.error) return { error: fallback.error.message };
          return { error: null };
        }
        return { error: listed.error.message };
      }
      const prevAssignee = input.previousAssignedTo ?? "";
      const prevStage = input.previousStage ?? "nuevo";
      const ids = (listed.data ?? [])
        .filter((row) => {
          if (
            softAssign &&
            !shouldInheritConversationAssignee(String(row.assigned_to ?? ""), prevAssignee)
          ) {
            return false;
          }
          if (
            softStage &&
            !shouldInheritConversationStage(String(row.stage ?? ""), prevStage)
          ) {
            return false;
          }
          return true;
        })
        .map((row) => String(row.id))
        .filter(Boolean);
      if (ids.length === 0) return { error: null };
      const withPro = await supabase.from("followup_tasks").update(patch).in("id", ids);
      if (withPro.error && missingCrmProColumn(withPro.error.message) && patch.stage) {
        const fallback = await supabase
          .from("followup_tasks")
          .update({ stage: patch.stage })
          .in("id", ids);
        if (fallback.error) return { error: fallback.error.message };
        return { error: null };
      }
      if (withPro.error) return { error: withPro.error.message };
      return { error: null };
    }

    const withPro = await supabase
      .from("followup_tasks")
      .update(patch)
      .eq("tenant_id", input.tenantId)
      .eq("status", "open")
      .in("phone", phones);

    if (withPro.error && missingCrmProColumn(withPro.error.message) && patch.stage) {
      const fallback = await supabase
        .from("followup_tasks")
        .update({ stage: patch.stage })
        .eq("tenant_id", input.tenantId)
        .eq("status", "open")
        .in("phone", phones);
      if (fallback.error) return { error: fallback.error.message };
      return { error: null };
    }
    if (withPro.error) return { error: withPro.error.message };
    return { error: null };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo espejar el chat al CRM.",
    };
  }
}
