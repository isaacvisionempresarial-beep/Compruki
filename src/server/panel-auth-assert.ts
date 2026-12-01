import type { PanelPermission } from "@/lib/panel-permissions";
import { getPanelAccess, isPilotPanelMember } from "@/server/panel-auth-access";
import type { PanelAccess } from "@/server/panel-auth-types";

/** Para Server Actions: sesión + membresía, sin redirect. */
export async function assertPanelSignedIn(): Promise<boolean> {
  return Boolean(await assertPanelAccess());
}

export async function assertPanelAccess(): Promise<PanelAccess | null> {
  const access = await getPanelAccess();
  if (!access || !(await isPilotPanelMember(access))) return null;
  return access;
}

export function hasPermission(access: PanelAccess, permission: PanelPermission): boolean {
  if (access.roleKey === "owner") return true;
  return Boolean(access.permissions[permission]);
}

export async function assertPermission(permission: PanelPermission): Promise<PanelAccess | null> {
  const access = await assertPanelAccess();
  return access && hasPermission(access, permission) ? access : null;
}
