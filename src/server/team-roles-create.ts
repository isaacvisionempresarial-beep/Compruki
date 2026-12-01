import {
  emptyPermissions,
  normalizePermissions,
  type PanelPermissions,
} from "@/lib/panel-permissions";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { mapRole, type RoleRow } from "@/server/team-types";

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
