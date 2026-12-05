export {
  PANEL_PERMISSION_KEYS,
  PANEL_ACTION_PERMISSION_KEYS,
  PANEL_MENU_PERMISSION_KEYS,
  isMenuPermission,
  type PanelPermission,
  type PanelPermissions,
} from "@/lib/panel-permissions-keys";
export { PANEL_PERMISSION_META, type PanelPermissionMeta } from "@/lib/panel-permissions-meta";
export { emptyPermissions, permissionsForRoleKey, roleKeyFromLegacy } from "@/lib/panel-permissions-roles";

import { PANEL_PERMISSION_KEYS, isMenuPermission, type PanelPermissions } from "@/lib/panel-permissions-keys";
import { emptyPermissions } from "@/lib/panel-permissions-roles";

/** Menús ausentes en roles viejos quedan visibles (true) para no romper accesos actuales. */
export function normalizePermissions(raw: unknown): PanelPermissions {
  const base = emptyPermissions(false);
  if (!raw || typeof raw !== "object") {
    for (const key of PANEL_PERMISSION_KEYS) if (isMenuPermission(key)) base[key] = true;
    return base;
  }
  const obj = raw as Record<string, unknown>;
  for (const key of PANEL_PERMISSION_KEYS) {
    if (isMenuPermission(key)) {
      base[key] = Object.prototype.hasOwnProperty.call(obj, key) ? Boolean(obj[key]) : true;
    } else {
      base[key] = Boolean(obj[key]);
    }
  }
  return base;
}