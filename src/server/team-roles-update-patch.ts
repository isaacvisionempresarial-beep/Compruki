import {
  normalizePermissions,
  type PanelPermissions,
} from "@/lib/panel-permissions";

export function buildTeamRolePatch(
  current: {
    key: string;
    permissions: unknown;
  },
  input: {
    label?: string;
    description?: string;
    permissions?: Partial<PanelPermissions>;
    active?: boolean;
  },
): Record<string, unknown> {
  const nextPermissions = input.permissions
    ? normalizePermissions({ ...normalizePermissions(current.permissions), ...input.permissions })
    : normalizePermissions(current.permissions);

  if (current.key === "owner") {
    nextPermissions.users_manage = true;
    nextPermissions.store_settings = true;
  }

  const patch: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
    permissions: nextPermissions,
  };
  if (input.label !== undefined) {
    const label = input.label.trim();
    if (label.length < 2) throw new Error("El nombre del rol es muy corto.");
    patch.label = label;
  }
  if (input.description !== undefined) {
    patch.description = input.description.trim().slice(0, 240);
  }
  if (input.active !== undefined) {
    if (current.key === "owner" && input.active === false) {
      throw new Error("No puedes desactivar el rol Propietario.");
    }
    patch.active = input.active;
  }
  return patch;
}
