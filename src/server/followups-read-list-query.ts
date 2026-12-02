import { dayAfter, mapRow, mergeOpenFollowupBuckets, type FollowupTask } from "@/server/followups-core";
import { queryOpenFollowupBuckets } from "@/server/followups-read-list-query-buckets";
export async function listOpenFollowupsProBuckets(tenantId: string, capped: number): Promise<{ tasks: FollowupTask[] | null; error: { message: string } | null; today: string }> {
  const today = new Date().toISOString().slice(0, 10);
  const [overdue, dueToday, high, recent] = await queryOpenFollowupBuckets(tenantId, capped, today, dayAfter(today));
  const proError = overdue.error || dueToday.error || high.error || recent.error || null;
  if (proError) return { tasks: null, error: proError, today };
  const mapRows = (data: unknown[] | null) => (data ?? []).map((row) => mapRow(row as Record<string, unknown>));
  return { tasks: mergeOpenFollowupBuckets([overdue, dueToday, high, recent].map((bucket) => mapRows(bucket.data)), capped, today), error: null, today };
}
