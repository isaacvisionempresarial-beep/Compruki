import { normalizeCrmPhone } from "@/lib/crm-contacts";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { getPilotTenantId } from "@/server/tenant";
import {
  dayAfter,
  mapRow,
  mergeOpenFollowupBuckets,
  missingCrmProColumn,
  missingStageColumn,
  missingTable,
  SELECT_LEGACY,
  SELECT_PRO,
  SELECT_STAGE,
  sortOpenFollowups,
  type FollowupTask,
  type OpenFollowupOpsCounts,
} from "@/server/followups-core";

export type { OpenFollowupOpsCounts } from "@/server/followups-core";

export async function countOpenFollowupOps(actorUserId = ""): Promise<OpenFollowupOpsCounts> {
  const empty: OpenFollowupOpsCounts = { open: 0, overdue: 0, today: 0, high: 0, mine: 0 };
  const today = new Date().toISOString().slice(0, 10);
  const tomorrow = dayAfter(today);
  try {
    const tenantId = await getPilotTenantId();
    const supabase = createAdminSupabase();
    const openBase = () =>
      supabase
        .from("followup_tasks")
        .select("id", { count: "exact", head: true })
        .eq("tenant_id", tenantId)
        .eq("status", "open");

    const [open, overdue, dueToday, high, mine] = await Promise.all([
      openBase(),
      openBase().not("due_at", "is", null).lt("due_at", today),
      openBase().gte("due_at", today).lt("due_at", tomorrow),
      openBase().eq("priority", "high"),
      actorUserId ? openBase().eq("assigned_to", actorUserId) : Promise.resolve({ count: 0, error: null as null }),
    ]);

    if (!open.error && !overdue.error && !dueToday.error && !high.error && !mine.error) {
      return {
        open: open.count ?? 0,
        overdue: overdue.count ?? 0,
        today: dueToday.count ?? 0,
        high: high.count ?? 0,
        mine: mine.count ?? 0,
      };
    }

    if (
      (open.error && missingCrmProColumn(open.error.message)) ||
      (overdue.error && missingCrmProColumn(overdue.error.message)) ||
      (dueToday.error && missingCrmProColumn(dueToday.error.message)) ||
      (high.error && missingCrmProColumn(high.error.message)) ||
      (mine.error && missingCrmProColumn(mine.error.message))
    ) {
      const rows = await listOpenFollowups(400).catch(() => [] as FollowupTask[]);
      return {
        open: rows.length,
        overdue: rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length,
        today: rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today).length,
        high: rows.filter((task) => task.priority === "high").length,
        mine: actorUserId ? rows.filter((task) => task.assignedTo === actorUserId).length : 0,
      };
    }
  } catch {
    /* empty abajo */
  }
  return empty;
}

/** Conteo de abiertos vencidos; intenta count exacto en DB y cae al listado urgente. */
export async function countOverdueOpenFollowups(limit = 400): Promise<number> {
  const counts = await countOpenFollowupOps().catch(() => null);
  if (counts) return counts.overdue;
  const today = new Date().toISOString().slice(0, 10);
  const rows = await listOpenFollowups(limit).catch(() => [] as FollowupTask[]);
  return rows.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today).length;
}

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
      const withStage = await supabase
        .from("followup_tasks")
        .select(SELECT_STAGE)
        .eq("tenant_id", tenantId)
        .eq("status", "open")
        .order("created_at", { ascending: false })
        .limit(capped);
      if (!withStage.error && withStage.data) {
        return sortOpenFollowups(withStage.data.map((row) => mapRow(row as Record<string, unknown>)));
      }
      if (withStage.error && missingStageColumn(withStage.error.message)) {
        const legacy = await supabase
          .from("followup_tasks")
          .select(SELECT_LEGACY)
          .eq("tenant_id", tenantId)
          .eq("status", "open")
          .order("created_at", { ascending: false })
          .limit(capped);
        if (legacy.error || !legacy.data) return [];
        return sortOpenFollowups(legacy.data.map((row) => mapRow(row as Record<string, unknown>)));
      }
    }

    return [];
  } catch {
    return [];
  }
}

export async function countOpenFollowupsByPhone(): Promise<Record<string, number>> {
  const open = await listOpenFollowups(400);
  const counts: Record<string, number> = {};
  for (const task of open) {
    const phone = normalizeCrmPhone(task.phone);
    if (!phone) continue;
    counts[phone] = (counts[phone] ?? 0) + 1;
  }
  return counts;
}

