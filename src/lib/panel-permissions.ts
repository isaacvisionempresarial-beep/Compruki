export { PANEL_PERMISSION_KEYS, type PanelPermission, type PanelPermissions } from "@/lib/panel-permissions-keys";
export { PANEL_PERMISSION_META } from "@/lib/panel-permissions-meta";
export { emptyPermissions, permissionsForRoleKey, roleKeyFromLegacy } from "@/lib/panel-permissions-roles";
import { PANEL_PERMISSION_KEYS, type PanelPermissions } from "@/lib/panel-permissions-keys";
import { emptyPermissions } from "@/lib/panel-permissions-roles";
export function normalizePermissions(raw: unknown): PanelPermissions {
  const base = emptyPermissions(false);
  if (!raw || typeof raw !== "object") return base;
  const obj = raw as Record<string, unknown>;
  for (const key of PANEL_PERMISSION_KEYS) base[key] = Boolean(obj[key]);
  return base;
}
