import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  dayAfter,
  mapRow,
  mergeOpenFollowupBuckets,
  missingCrmProColumn,
  SELECT_PRO,
  type FollowupTask,
} from "@/server/followups-core";
import { listOpenFollowupsFallback } from "@/server/followups-read-list-fallback";

/** Seguimientos abiertos por urgencia (vencido → hoy → alta). Tope operativo 400. */
export async function listOpenFollowups(limit = 200): Promise<FollowupTask[]> {
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const capped = Math.min(400, Math.max(1, limit));
    const today = new Date().toISOString().slice(0, 10);
    const tomorrow = dayAfter(today);

    const openPro = () =>
      supabase
        .from("followup_tasks")
        .select(SELECT_PRO)
        .eq("tenant_id", tenantId)
        .eq("status", "open");

    const [overdue, dueToday, high, recent] = await Promise.all([
      openPro().not("due_at", "is", null).lt("due_at", today).order("due_at", { ascending: true }).limit(capped),
      openPro()
        .gte("due_at", today)
        .lt("due_at", tomorrow)
        .order("due_at", { ascending: true })
        .limit(capped),
      openPro().eq("priority", "high").order("created_at", { ascending: false }).limit(capped),
      openPro().order("created_at", { ascending: false }).limit(capped),
    ]);

    const proError =
      overdue.error || dueToday.error || high.error || recent.error
        ? overdue.error || dueToday.error || high.error || recent.error
        : null;

    if (!proError) {
      const mapRows = (data: unknown[] | null) =>
        (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
      return mergeOpenFollowupBuckets(
        [mapRows(overdue.data), mapRows(dueToday.data), mapRows(high.data), mapRows(recent.data)],
        capped,
        today,
      );
    }

    if (proError && missingCrmProColumn(proError.message)) {
      return listOpenFollowupsFallback(tenantId, capped);
    }

    return [];
  } catch {
    return [];
  }
}
