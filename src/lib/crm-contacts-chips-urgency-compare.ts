/** Orden operativo: vencido → hoy → alta → fecha cercana → más reciente. */
export function compareOpenFollowupsByUrgency(
  a: { dueAt: string | null; priority: string; createdAt: string },
  b: { dueAt: string | null; priority: string; createdAt: string },
  today = new Date().toISOString().slice(0, 10),
) {
  const aDue = a.dueAt?.slice(0, 10) || "";
  const bDue = b.dueAt?.slice(0, 10) || "";
  const aOver = Boolean(aDue && aDue < today);
  const bOver = Boolean(bDue && bDue < today);
  if (aOver !== bOver) return aOver ? -1 : 1;
  const aToday = aDue === today;
  const bToday = bDue === today;
  if (aToday !== bToday) return aToday ? -1 : 1;
  const aHigh = a.priority === "high";
  const bHigh = b.priority === "high";
  if (aHigh !== bHigh) return aHigh ? -1 : 1;
  if (aDue !== bDue) {
    if (!aDue) return 1;
    if (!bDue) return -1;
    return aDue.localeCompare(bDue);
  }
  return b.createdAt.localeCompare(a.createdAt);
}
