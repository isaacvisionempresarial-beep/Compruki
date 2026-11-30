import { compareOpenFollowupsByUrgency } from "@/lib/crm-contacts";
import type { FollowupTask } from "@/server/followups-core-types";

/** Une buckets (vencido / hoy / alta / reciente) sin duplicar y aplica el tope de urgencia. */
export function mergeOpenFollowupBuckets(
  buckets: FollowupTask[][],
  limit: number,
  today = new Date().toISOString().slice(0, 10),
): FollowupTask[] {
  const byId = new Map<string, FollowupTask>();
  for (const bucket of buckets) {
    for (const task of bucket) {
      if (!byId.has(task.id)) byId.set(task.id, task);
    }
  }
  return [...byId.values()]
    .sort((a, b) => compareOpenFollowupsByUrgency(a, b, today))
    .slice(0, Math.max(1, limit));
}

export function sortOpenFollowups(rows: FollowupTask[]): FollowupTask[] {
  const today = new Date().toISOString().slice(0, 10);
  return [...rows].sort((a, b) => compareOpenFollowupsByUrgency(a, b, today));
}

export function dayAfter(isoDay: string) {
  const at = new Date(`${isoDay}T12:00:00.000Z`);
  at.setUTCDate(at.getUTCDate() + 1);
  return at.toISOString().slice(0, 10);
}