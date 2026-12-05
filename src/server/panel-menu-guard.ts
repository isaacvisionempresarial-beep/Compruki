import { redirect } from "next/navigation";
import type { PanelPermission } from "@/lib/panel-permissions";
import { menuPermissionForPath } from "@/lib/panel-menu-routes";
import { hasPermission, requirePanelAccess, type PanelAccess } from "@/server/panel-auth";

export async function requirePanelMenu(permission: PanelPermission): Promise<PanelAccess> {
  const access = await requirePanelAccess();
  if (!hasPermission(access, permission)) redirect("/panel?error=sin-permiso-menu");
  return access;
}

export async function requirePanelMenuPath(pathname: string): Promise<PanelAccess> {
  const access = await requirePanelAccess();
  const permission = menuPermissionForPath(pathname);
  if (permission && !hasPermission(access, permission)) redirect("/panel?error=sin-permiso-menu");
  return access;
}