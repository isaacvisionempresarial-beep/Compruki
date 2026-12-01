import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import type { FollowupPriority } from "@/server/followups-core";
import { followupMetaDbError } from "@/server/followups-mutate-meta-errors";
import { buildFollowupMetaPatch } from "@/server/followups-mutate-meta-patch";
import {
  loadFollowupAssigneeContext,
  syncFollowupAssignee,
} from "@/server/followups-mutate-meta-sync";

export async function updateFollowupMeta(input: {
  id: string;
  assignedTo?: string;
  dueAt?: string | null;
  priority?: FollowupPriority;
  note?: string;
}): Promise<{ error: string | null; syncWarning?: string | null }> {
  const id = input.id.trim();
  if (!id) return { error: "Falta el seguimiento." };

  const built = buildFollowupMetaPatch(input);
  if (built.error) return { error: built.error };
  const patch = built.patch;
  if (Object.keys(patch).length === 0) return { error: null };

  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    let previousAssignee = "";
    let phoneForSync = "";
    if (input.assignedTo !== undefined) {
      const ctx = await loadFollowupAssigneeContext(tenantId, id);
      if (ctx.error) return { error: ctx.error };
      previousAssignee = ctx.previousAssignee;
      phoneForSync = ctx.phoneForSync;
    }
    const { data, error } = await supabase
      .from("followup_tasks")
      .update(patch)
      .eq("tenant_id", tenantId)
      .eq("id", id)
      .eq("status", "open")
      .select("phone")
      .maybeSingle();

    if (error) return { error: followupMetaDbError(error.message) };
    const phone = phoneForSync || String(data?.phone ?? "");
    let syncWarning: string | null = null;
    if (phone && input.assignedTo !== undefined) {
      syncWarning = await syncFollowupAssignee(tenantId, phone, input.assignedTo, previousAssignee);
    }
    return { error: null, syncWarning };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "No se pudo actualizar el seguimiento.",
    };
  }
}
