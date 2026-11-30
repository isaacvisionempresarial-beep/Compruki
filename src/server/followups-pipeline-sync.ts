import { isFollowupStageId, type FollowupStageId } from "@/lib/crm-pipeline";
import { shouldInheritConversationAssignee, shouldInheritConversationStage } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingCrmProColumn, phoneCandidates, type SyncResult } from "@/server/followups-core";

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