import { getPilotTenantId } from "@/server/tenant";
import { missingCrmProColumn, type FollowupTask } from "@/server/followups-core";
import { listOpenFollowupsFallback } from "@/server/followups-read-list-fallback";
import { listOpenFollowupsProBuckets } from "@/server/followups-read-list-query";

/** Seguimientos abiertos por urgencia (vencido → hoy → alta). Tope operativo 400. */
export async function listOpenFollowups(limit = 200): Promise<FollowupTask[]> {
  try {
    const tenantId = await getPilotTenantId();
    const capped = Math.min(400, Math.max(1, limit));
    const result = await listOpenFollowupsProBuckets(tenantId, capped);
    if (!result.error && result.tasks) return result.tasks;
    if (result.error && missingCrmProColumn(result.error.message)) {
      return listOpenFollowupsFallback(tenantId, capped);
    }
    return [];
  } catch {
    return [];
  }
}
