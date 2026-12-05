import type { createAdminSupabase } from "@/lib/supabase/admin";
import { findAuthUserIdByEmail } from "@/server/team-members-invite-send-auth";

/** Resuelve o crea el usuario Auth. La contraseña se asigna aparte (panel, no Google). */
export async function resolveInviteUser(
  admin: ReturnType<typeof createAdminSupabase>,
  tenantId: string,
  email: string,
  password: string,
): Promise<{ userId: string; created: boolean }> {
  const existingUserId = await findAuthUserIdByEmail(email);
  if (existingUserId) {
    const { data: existing } = await admin.from("memberships").select("id").eq("tenant_id", tenantId).eq("user_id", existingUserId).maybeSingle();
    if (existing?.id) throw new Error("Ese correo ya tiene acceso al panel.");
    return { userId: existingUserId, created: false };
  }
  const { data, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error || !data.user) throw new Error(error?.message || "No se pudo crear el usuario.");
  return { userId: data.user.id, created: true };
}