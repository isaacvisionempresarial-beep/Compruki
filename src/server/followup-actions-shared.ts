import type { FollowupPriority } from "@/server/followups";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";

export function requireCrmAccess() {
  return assertPanelAccess().then((access) => (access && hasPermission(access, "whatsapp_manage") ? access : null));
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
  return raw === "mine" || raw === "overdue" || raw === "today" || raw === "high" ? raw : "";
}

export function clientesRedirect(extra: Record<string, string> = {}, formData?: FormData) {
  const sp = new URLSearchParams(extra);
  const boardF = readBoardFilter(formData);
  if (boardF && !sp.has("f")) sp.set("f", boardF);
  const query = sp.toString();
  return query ? `/panel/clientes?${query}` : "/panel/clientes";
}