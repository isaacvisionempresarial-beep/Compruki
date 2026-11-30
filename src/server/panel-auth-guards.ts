import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import type { PanelPermission } from "@/lib/panel-permissions";
import { getPanelAccess, getPanelUser, isPilotPanelMember } from "@/server/panel-auth-access";
import type { PanelAccess } from "@/server/panel-auth-types";

export async function requirePanelUser(): Promise<User> {
  const access = await requirePanelAccess();
  return access.user;
}

export async function requirePanelAccess(): Promise<PanelAccess> {
  const access = await getPanelAccess();
  if (!access) {
    const user = await getPanelUser();
    redirect(user ? "/ingresar?error=sin-acceso" : "/ingresar");
  }
  if (!(await isPilotPanelMember(access))) redirect("/ingresar?error=otra-tienda");
  return access;
}

export async function requirePanelUserOrNull(): Promise<User | null> {
  const access = await getPanelAccess();
  return access?.user ?? null;
}

/** Para Server Actions: sesión + membresía, sin redirect. */
export async function assertPanelSignedIn(): Promise<boolean> {
  return Boolean(await assertPanelAccess());
}

export async function assertPanelAccess(): Promise<PanelAccess | null> {
  const access = await getPanelAccess();
  if (!access) return null;
  if (!(await isPilotPanelMember(access))) return null;
  return access;
}

export function hasPermission(access: PanelAccess, permission: PanelPermission): boolean {
  if (access.roleKey === "owner") return true;
  return Boolean(access.permissions[permission]);
}

export async function assertPermission(permission: PanelPermission): Promise<PanelAccess | null> {
  const access = await assertPanelAccess();
  if (!access) return null;
  if (!hasPermission(access, permission)) return null;
  return access;
}