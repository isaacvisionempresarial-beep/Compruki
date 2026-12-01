import { isFollowupStageId, type FollowupStageId } from "@/lib/crm-pipeline";
import { shouldInheritConversationAssignee, shouldInheritConversationStage } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { missingCrmProColumn, type SyncResult } from "@/server/followups-core";

export async function syncOpenFollowupsSoft(input: {
  tenantId: string;
  phones: string[];
  patch: Record<string, unknown>;
  assignedTo?: string;
  stage?: FollowupStageId;
  previousAssignedTo?: string;
  assignScope?: "all" | "soft";
  previousStage?: FollowupStageId;
  stageScope?: "all" | "soft";
}): Promise<SyncResult> {
  const softAssign =
    input.assignedTo !== undefined && (input.assignScope ?? "all") === "soft";
  const softStage =
    Boolean(input.stage && isFollowupStageId(input.stage)) &&
    (input.stageScope ?? "all") === "soft";

  const supabase = createAdminSupabase();
  const listed = await supabase
    .from("followup_tasks")
    .select("id, assigned_to, stage")
    .eq("tenant_id", input.tenantId)
    .eq("status", "open")
    .in("phone", input.phones);
  if (listed.error) {
    if (missingCrmProColumn(listed.error.message) && input.patch.stage && !softStage) {
      const fallback = await supabase
        .from("followup_tasks")
        .update({ stage: input.patch.stage })
        .eq("tenant_id", input.tenantId)
        .eq("status", "open")
        .in("phone", input.phones);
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
  const withPro = await supabase.from("followup_tasks").update(input.patch).in("id", ids);
  if (withPro.error && missingCrmProColumn(withPro.error.message) && input.patch.stage) {
    const fallback = await supabase
      .from("followup_tasks")
      .update({ stage: input.patch.stage })
      .in("id", ids);
    if (fallback.error) return { error: fallback.error.message };
    return { error: null };
  }
  if (withPro.error) return { error: withPro.error.message };
  return { error: null };
}
