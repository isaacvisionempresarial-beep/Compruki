import { createAdminSupabase } from "@/lib/supabase/admin";
import type { RunRow } from "@/server/agent-runs-types";

export function isMissingActorColumn(message: string) {
  return message.includes("actor_name");
}

export async function selectRunRows(
  supabase: ReturnType<typeof createAdminSupabase>,
  tenantId: string,
  columns: string,
  limit: number,
): Promise<RunRow[] | null> {
  const first = await supabase
    .from("agent_runs")
    .select(columns)
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (!first.error) return (first.data ?? []) as unknown as RunRow[];
  if (!isMissingActorColumn(first.error.message)) return null;

  const fallback = await supabase
    .from("agent_runs")
    .select("id, agent_id, status, summary, cost_estimate_cop, created_at, created_by")
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (fallback.error) return null;
  return (fallback.data ?? []) as unknown as RunRow[];
}