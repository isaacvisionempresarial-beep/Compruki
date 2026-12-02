import type { PanelPermissions } from "@/lib/panel-permissions-keys";
export function emptyPermissions(value = false): PanelPermissions {
  return { orders_money: value, catalog_manage: value, agents_manage: value, store_settings: value, users_manage: value, backups: value, whatsapp_manage: value };
}
export function permissionsForRoleKey(key: string): PanelPermissions {
  if (key === "owner") return emptyPermissions(true);
  if (key === "operator" || key === "atencion") return { ...emptyPermissions(false), whatsapp_manage: true };
  return emptyPermissions(false);
}
export function roleKeyFromLegacy(role: string): "owner" | "operator" { return role === "owner" ? "owner" : "operator"; }
