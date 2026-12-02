import { createAdminSupabase } from "@/lib/supabase/admin";
import { followupMetaDbError } from "@/server/followups-mutate-meta-errors";
import { syncFollowupAssignee, type loadFollowupAssigneeContext } from "@/server/followups-mutate-meta-sync";
import type { FollowupMetaUpdateInput } from "@/server/followups-mutate-meta-types";

export async function applyFollowupMetaPatch(tenantId: string, input: FollowupMetaUpdateInput, ctx: Awaited<ReturnType<typeof loadFollowupAssigneeContext>> | null): Promise<{ error: string | null; syncWarning?: string | null }> {
  const { data, error } = await createAdminSupabase().from("followup_tasks").update(input.patch)
    .eq("tenant_id", tenantId).eq("id", input.id).eq("status", "open").select("phone").maybeSingle();
  if (error) return { error: followupMetaDbError(error.message) };
  const phone = ctx?.phoneForSync || String(data?.phone ?? "");
  const syncWarning = phone && input.assignedTo !== undefined ? await syncFollowupAssignee(tenantId, phone, input.assignedTo, ctx?.previousAssignee ?? "") : null;
  return { error: null, syncWarning };
}
