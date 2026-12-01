import { hasPermission, type requirePanelAccess } from "@/server/panel-auth";
import type { readDropiQueue } from "@/server/dropi-connection";
import type { getHealthSnapshot } from "@/server/health";

export function buildConnectionsScreenProps(
  access: Awaited<ReturnType<typeof requirePanelAccess>>, health: Awaited<ReturnType<typeof getHealthSnapshot>>,
  queue: Awaited<ReturnType<typeof readDropiQueue>>,
) {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/$/, "") || null;
  return {
    healthOk: health.ok, tenantPilotOk: health.checks.tenantPilot,
    openaiConnected: health.openaiConnected, openaiKeyConfigured: health.checks.openaiKey,
    connection: queue.connection, jobs: queue.jobs, canProbeOpenAI: hasPermission(access, "agents_manage"),
    siteUrl, plannedDomain: "compruki.com",
  };
}
