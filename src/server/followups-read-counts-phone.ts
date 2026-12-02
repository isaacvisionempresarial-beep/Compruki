import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { listOpenFollowups } from "@/server/followups-read-list";
export async function countOpenFollowupsByPhone(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const phone of (await listOpenFollowups(400)).map((task) => normalizeCrmPhone(task.phone))) if (phone) counts[phone] = (counts[phone] ?? 0) + 1;
  return counts;
}
