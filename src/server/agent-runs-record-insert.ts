import { createAdminSupabase } from "@/lib/supabase/admin";
import { isMissingActorColumn } from "@/server/agent-runs-query";
import type { buildAgentRunRow } from "@/server/agent-runs-record-row";

/** Inserta la corrida; reintenta sin actor_name si la columna aún no existe. */
export async function insertAgentRunRow(row: ReturnType<typeof buildAgentRunRow>, actorName: string | null) {
  const supabase = createAdminSupabase();
  const first = await supabase.from("agent_runs").insert(row).select("id").single();
  if (!(first.error && actorName && isMissingActorColumn(first.error.message))) return first;
  const { actor_name: _drop, ...withoutActor } = row as typeof row & { actor_name?: string };
  return supabase.from("agent_runs").insert(withoutActor).select("id").single();
}
