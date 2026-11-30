import type { FollowupPriority } from "@/server/followups";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export function requireCrmAccess() {
  return assertPanelAccess().then((access) => {
    if (!access) return null;
    if (!hasPermission(access, "whatsapp_manage")) return null;
    return access;
  });
}

export function readFollowupPriority(raw: string): FollowupPriority {
  const value = raw.trim().toLowerCase();
  if (value === "low" || value === "high") return value;
  return "normal";
}

export function followupLocalDayIso(offsetDays = 0) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date.toISOString().slice(0, 10);
}

function readBoardFilter(formData?: FormData) {
  const raw = String(formData?.get("f") ?? "").trim().toLowerCase();
  if (raw === "mine" || raw === "overdue" || raw === "today" || raw === "high") return raw;
  return "";
}

export function clientesRedirect(extra: Record<string, string> = {}, formData?: FormData) {
  const sp = new URLSearchParams(extra);
  const boardF = readBoardFilter(formData);
  if (boardF && !sp.has("f")) sp.set("f", boardF);
  const query = sp.toString();
  return query ? `/panel/clientes?${query}` : "/panel/clientes";
}