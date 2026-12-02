import type { HealthSnapshot } from "@/server/health-types";
import { probeOpenAI } from "@/server/openai-client";
import { buildEnvHealthChecks } from "@/server/health-snapshot-env";
import { fillHealthProbes } from "@/server/health-snapshot-probes";

export async function getHealthSnapshot(): Promise<HealthSnapshot> {
  const checks = buildEnvHealthChecks();
  await fillHealthProbes(checks);
  const openaiConnected = (await probeOpenAI()).ok; const ok = checks.siteUrl && checks.supabaseUrl && checks.supabaseAnon && checks.serviceRole && checks.tenantPilot; return { ok, dropiConnected: false, openaiConnected, checks };
}
