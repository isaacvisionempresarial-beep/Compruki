import type { FollowupPriority } from "@/server/followups";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export { clientesRedirect } from "@/server/followup-actions-redirect";

export function requireCrmAccess() { return assertPanelAccess().then((access) => (access && hasPermission(access, "whatsapp_manage") ? access : null)); }

export function readFollowupPriority(raw: string): FollowupPriority {
  const value = raw.trim().toLowerCase();
  return value === "low" || value === "high" ? value : "normal";
}

export function followupLocalDayIso(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}
