import { createAdminSupabase } from "@/lib/supabase/admin";
import {
  dayAfter,
  mapRow,
  mergeOpenFollowupBuckets,
  SELECT_PRO,
  type FollowupTask,
} from "@/server/followups-core";

export async function listOpenFollowupsProBuckets(
  tenantId: string,
  capped: number,
): Promise<{ tasks: FollowupTask[] | null; error: { message: string } | null; today: string }> {
  const supabase = createAdminSupabase();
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
    openPro().gte("due_at", today).lt("due_at", tomorrow).order("due_at", { ascending: true }).limit(capped),
    openPro().eq("priority", "high").order("created_at", { ascending: false }).limit(capped),
    openPro().order("created_at", { ascending: false }).limit(capped),
  ]);

  const proError =
    overdue.error || dueToday.error || high.error || recent.error
      ? overdue.error || dueToday.error || high.error || recent.error
      : null;

  if (proError) return { tasks: null, error: proError, today };

  const mapRows = (data: unknown[] | null) =>
    (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
  return {
    tasks: mergeOpenFollowupBuckets(
      [mapRows(overdue.data), mapRows(dueToday.data), mapRows(high.data), mapRows(recent.data)],
      capped,
      today,
    ),
    error: null,
    today,
  };
}
