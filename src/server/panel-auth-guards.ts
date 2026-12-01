import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { getPanelAccess, getPanelUser, isPilotPanelMember } from "@/server/panel-auth-access";
import type { PanelAccess } from "@/server/panel-auth-types";

export { assertPanelSignedIn, assertPanelAccess, hasPermission, assertPermission } from "@/server/panel-auth-assert";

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
