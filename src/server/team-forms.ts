import {
  emptyPermissions,
  PANEL_PERMISSION_KEYS,
  type PanelPermission,
  type PanelPermissions,
} from "@/lib/panel-permissions";

export function parsePermissionsForm(formData: FormData): PanelPermissions {
  const next = emptyPermissions(false);
  for (const key of PANEL_PERMISSION_KEYS) {
    next[key as PanelPermission] = formData.get(`perm_${key}`) === "on" || formData.get(`perm_${key}`) === "true";
  }
  return next;
}
