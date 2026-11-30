import {
  emptyPermissions,
  normalizePermissions,
  type PanelPermissions,
} from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapRole, type RoleRow, type TeamRole } from "@/server/team-types";

export async function listTeamRoles(tenantId: string, opts?: { activeOnly?: boolean }): Promise<TeamRole[]> {
  const admin = createAdminSupabase();
  let query = admin
    .from("panel_roles")
    .select("id, key, label, description, permissions, is_system, active")
    .eq("tenant_id", tenantId)
    .order("is_system", { ascending: false })
    .order("label", { ascending: true });
  if (opts?.activeOnly) query = query.eq("active", true);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data as RoleRow[] | null)?.map(mapRole) ?? [];
}


function slugifyRoleKey(label: string) {
  const base = label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40);
  if (base.length >= 2 && /^[a-z]/.test(base)) return base;
  return `rol_${Date.now().toString(36)}`;
}

export async function createTeamRole(
  tenantId: string,
  input: { label: string; description?: string; permissions?: Partial<PanelPermissions> },
) {
  const label = input.label.trim();
  if (label.length < 2) throw new Error("El nombre del rol es muy corto.");
  const permissions = { ...emptyPermissions(false), ...normalizePermissions(input.permissions ?? {}) };
  if (permissions.users_manage && !permissions.store_settings) {
    /* permitido: se puede dar users_manage sin store_settings */
  }
  const admin = createAdminSupabase();
  let key = slugifyRoleKey(label);
  for (let i = 0; i < 5; i += 1) {
    const candidate = i === 0 ? key : `${key}_${i + 1}`;
    const { data, error } = await admin
      .from("panel_roles")
      .insert({
        tenant_id: tenantId,
        key: candidate,
        label,
        description: (input.description ?? "").trim().slice(0, 240),
        permissions,
        is_system: false,
        active: true,
        updated_at: new Date().toISOString(),
      })
      .select("id, key, label, description, permissions, is_system, active")
      .maybeSingle();
    if (!error && data) return mapRole(data as RoleRow);
    if (!error || !/duplicate|unique/i.test(error.message)) {
      throw new Error(error?.message || "No se pudo crear el rol.");
    }
  }
  throw new Error("No se pudo crear el rol: clave duplicada.");
}

export async function updateTeamRole(
  tenantId: string,
  roleId: string,
  input: {
    label?: string;
    description?: string;
    permissions?: Partial<PanelPermissions>;
    active?: boolean;
  },
) {
  const admin = createAdminSupabase();
  const { data: current, error: readError } = await admin
    .from("panel_roles")
    .select("id, key, label, description, permissions, is_system, active")
    .eq("tenant_id", tenantId)
    .eq("id", roleId)
    .maybeSingle();
  if (readError || !current) throw new Error("Rol no encontrado.");

  const nextPermissions = input.permissions
    ? normalizePermissions({ ...normalizePermissions(current.permissions), ...input.permissions })
    : normalizePermissions(current.permissions);

  // Propietario siempre conserva control de equipo.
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

  const { data, error } = await admin
    .from("panel_roles")
    .update(patch)
    .eq("tenant_id", tenantId)
    .eq("id", roleId)
    .select("id, key, label, description, permissions, is_system, active")
    .maybeSingle();
  if (error || !data) throw new Error(error?.message || "No se pudo actualizar el rol.");
  return mapRole(data as RoleRow);
}


