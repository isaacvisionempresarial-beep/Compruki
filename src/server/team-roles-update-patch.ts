import { normalizePermissions, type PanelPermissions } from "@/lib/panel-permissions";

export function buildTeamRolePatch(current: { key: string; permissions: unknown }, input: { label?: string; description?: string; permissions?: Partial<PanelPermissions>; active?: boolean }): Record<string, unknown> {
  const nextPermissions = normalizePermissions(input.permissions ? { ...normalizePermissions(current.permissions), ...input.permissions } : current.permissions);
  if (current.key === "owner") { nextPermissions.users_manage = true; nextPermissions.store_settings = true; }
  const patch: Record<string, unknown> = { updated_at: new Date().toISOString(), permissions: nextPermissions };
  const label = input.label?.trim();
  if (label !== undefined && label.length < 2) throw new Error("El nombre del rol es muy corto.");
  if (label !== undefined) patch.label = label;
  if (input.description !== undefined) patch.description = input.description.trim().slice(0, 240);
  if (current.key === "owner" && input.active === false) throw new Error("No puedes desactivar el rol Propietario.");
  if (input.active !== undefined) patch.active = input.active;
  return patch;
}
