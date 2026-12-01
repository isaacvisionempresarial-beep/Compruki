export {
  PANEL_PERMISSION_KEYS,
  type PanelPermission,
  type PanelPermissions,
} from "@/lib/panel-permissions-keys";
export { PANEL_PERMISSION_META } from "@/lib/panel-permissions-meta";

import {
  PANEL_PERMISSION_KEYS,
  type PanelPermissions,
} from "@/lib/panel-permissions-keys";

export function emptyPermissions(value = false): PanelPermissions {
  return {
    orders_money: value,
    catalog_manage: value,
    agents_manage: value,
    store_settings: value,
    users_manage: value,
    backups: value,
    whatsapp_manage: value,
  };
}

export function normalizePermissions(raw: unknown): PanelPermissions {
  const base = emptyPermissions(false);
  if (!raw || typeof raw !== "object") return base;
  const obj = raw as Record<string, unknown>;
  for (const key of PANEL_PERMISSION_KEYS) {
    base[key] = Boolean(obj[key]);
  }
  return base;
}

export function permissionsForRoleKey(key: string): PanelPermissions {
  if (key === "owner") return emptyPermissions(true);
  if (key === "operator" || key === "atencion") {
    return { ...emptyPermissions(false), whatsapp_manage: true };
  }
  return emptyPermissions(false);
}

export function roleKeyFromLegacy(role: string): "owner" | "operator" {
  return role === "owner" ? "owner" : "operator";
}
