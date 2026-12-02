import { type FollowupTask } from "@/server/followups-core";
import { listOpenFollowups } from "@/server/followups-read-list";
import { countOpenFollowupOps } from "@/server/followups-read-counts-ops";
export { countOpenFollowupOps } from "@/server/followups-read-counts-ops";
export { countOpenFollowupsByPhone } from "@/server/followups-read-counts-phone";
/** Conteo de abiertos vencidos; intenta count exacto en DB y cae al listado urgente. */
export async function countOverdueOpenFollowups(limit = 400): Promise<number> {
  const counts = await countOpenFollowupOps().catch(() => null);
  if (counts) return counts.overdue;
  const today = new Date().toISOString().slice(0, 10), rows = await listOpenFollowups(limit).catch(() => [] as FollowupTask[]); return rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length;
}
