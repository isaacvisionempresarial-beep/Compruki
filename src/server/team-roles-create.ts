import { emptyPermissions, normalizePermissions, type PanelPermissions } from "@/lib/panel-permissions";
import { insertTeamRoleUnique } from "@/server/team-roles-create-insert";
export async function createTeamRole(tenantId: string, input: { label: string; description?: string; permissions?: Partial<PanelPermissions> }) {
  const label = input.label.trim();
  if (label.length < 2) throw new Error("El nombre del rol es muy corto.");
  const permissions = { ...emptyPermissions(false), ...normalizePermissions(input.permissions ?? {}) };
  return insertTeamRoleUnique(tenantId, label, (input.description ?? "").trim().slice(0, 240), permissions);
}
