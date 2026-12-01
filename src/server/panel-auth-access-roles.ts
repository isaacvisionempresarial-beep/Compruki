import {
  permissionsForRoleKey,
  roleKeyFromLegacy,
  type PanelPermissions,
} from "@/lib/panel-permissions";
import { loadRoleFromPanelRoles } from "@/server/panel-auth-access-roles-lookup";

export async function loadRolePermissions(
  tenantId: string,
  roleId: string | null,
  legacyRole: string,
): Promise<{ roleId: string | null; roleKey: string; roleLabel: string; permissions: PanelPermissions }> {
  const legacyKey = roleKeyFromLegacy(legacyRole);
  const fallback = {
    roleId,
    roleKey: legacyKey,
    roleLabel: legacyKey === "owner" ? "Propietario" : "Operador",
    permissions: permissionsForRoleKey(legacyKey),
  };

  try {
    const found = await loadRoleFromPanelRoles(tenantId, roleId, legacyKey);
    if (found) return found;
  } catch {
    /* tablas 019 aún no aplicadas */
  }

  return fallback;
}
