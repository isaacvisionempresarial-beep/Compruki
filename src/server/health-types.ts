import type { HealthChecks } from "@/server/health-types-checks";

export type { HealthChecks };

export type HealthSnapshot = {
  ok: boolean;
  dropiConnected: false;
  openaiConnected: boolean;
  checks: HealthChecks;
};
