import type { HealthChecks } from "@/server/health";

export type SettingsCheckLabel = {
  key: keyof HealthChecks;
  label: string;
  hint?: string;
};
