import { createAdminSupabase } from "@/lib/supabase/admin";
import type { HealthChecks } from "@/server/health-types";
import { assignTableHealthProbes } from "@/server/health-snapshot-probes-run";

/** Completa checks que requieren probes a Supabase/tablas. */
export async function fillHealthProbes(checks: HealthChecks): Promise<void> {
  if (!(checks.supabaseUrl && checks.serviceRole)) return;

  try {
    const supabase = createAdminSupabase();
    const { data, error } = await supabase.from("tenants").select("id").eq("slug", "tienda-piloto").maybeSingle();
    checks.tenantPilot = !error && Boolean(data?.id);
  } catch {
    checks.tenantPilot = false;
  }

  await assignTableHealthProbes(checks);
}
