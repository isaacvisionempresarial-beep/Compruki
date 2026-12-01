import type { HealthSnapshot } from "@/server/health-types";
import { probeOpenAI } from "@/server/openai-client";
import { buildEnvHealthChecks } from "@/server/health-snapshot-env";
import { fillHealthProbes } from "@/server/health-snapshot-probes";

/** Snapshot completo para el panel. GET /api/health público solo expone ok. */
export async function getHealthSnapshot(): Promise<HealthSnapshot> {
  const checks = buildEnvHealthChecks();
  await fillHealthProbes(checks);

  const openaiProbe = await probeOpenAI();
  const openaiConnected = openaiProbe.ok;

  const ok =
    checks.siteUrl && checks.supabaseUrl && checks.supabaseAnon && checks.serviceRole && checks.tenantPilot;

  return {
    ok,
    dropiConnected: false,
    openaiConnected,
    checks,
  };
}
