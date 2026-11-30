import { createAdminSupabase } from "@/lib/supabase/admin";
import { siteUrl } from "@/lib/site-url";

async function findAuthUserIdByEmail(email: string): Promise<string | null> {
  const admin = createAdminSupabase();
  const normalized = email.trim().toLowerCase();
  // listUsers is paginated; for MVP search first pages.
  for (let page = 1; page <= 5; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw new Error(error.message);
    const found = data.users.find((user) => user.email?.toLowerCase() === normalized);
    if (found) return found.id;
    if (data.users.length < 200) break;
  }
  return null;
}

export async function inviteTeamMember(
  tenantId: string,
  input: { email: string; roleId: string },
): Promise<{ invited: boolean; membershipId: string; userId: string }> {
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) throw new Error("Correo inválido.");

  const admin = createAdminSupabase();
  const { data: role, error: roleError } = await admin
    .from("panel_roles")
    .select("id, key, active")
    .eq("tenant_id", tenantId)
    .eq("id", input.roleId)
    .maybeSingle();
  if (roleError || !role || role.active === false) throw new Error("Rol no válido o inactivo.");

  let userId = await findAuthUserIdByEmail(email);
  let invited = false;

  if (userId) {
    const { data: existing } = await admin
      .from("memberships")
      .select("id")
      .eq("tenant_id", tenantId)
      .eq("user_id", userId)
      .maybeSingle();
    if (existing?.id) throw new Error("Ese correo ya tiene acceso al panel.");
  } else {
    const { data, error } = await admin.auth.admin.inviteUserByEmail(email, {
      redirectTo: siteUrl("/auth/callback?next=/panel"),
    });
    if (error || !data.user) throw new Error(error?.message || "No se pudo enviar la invitación.");
    userId = data.user.id;
    invited = true;
  }

  const mirrorRole = role.key === "owner" ? "owner" : "operator";
  const inviteStatus = invited ? "pending" : "active";
  const basePayload = {
    tenant_id: tenantId,
    user_id: userId,
    role: mirrorRole,
    role_id: role.id,
  };
  let membership: { id: string } | null = null;
  let membershipError: { message: string } | null = null;
  {
    const withInvite = await admin
      .from("memberships")
      .insert({
        ...basePayload,
        invite_status: inviteStatus,
        invited_email: email,
        invited_at: new Date().toISOString(),
      })
      .select("id")
      .maybeSingle();
    if (withInvite.error && /invite_status|invited_email|schema cache|column/i.test(withInvite.error.message)) {
      const legacy = await admin.from("memberships").insert(basePayload).select("id").maybeSingle();
      membership = legacy.data;
      membershipError = legacy.error;
    } else {
      membership = withInvite.data;
      membershipError = withInvite.error;
    }
  }
  if (membershipError || !membership) {
    throw new Error(membershipError?.message || "No se pudo crear la membresía.");
  }

  return { invited, membershipId: String(membership.id), userId };
}

export async function resendTeamInvite(tenantId: string, membershipId: string) {
  const admin = createAdminSupabase();
  const { data: membership, error } = await admin
    .from("memberships")
    .select("id, user_id, invited_email")
    .eq("tenant_id", tenantId)
    .eq("id", membershipId)
    .maybeSingle();
  if (error || !membership) throw new Error("Miembro no encontrado.");

  const { data: userData } = await admin.auth.admin.getUserById(String(membership.user_id));
  const email = (userData.user?.email || String(membership.invited_email || "")).trim().toLowerCase();
  if (!email.includes("@")) throw new Error("No hay correo para reenviar la invitación.");

  const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, {
    redirectTo: siteUrl("/auth/callback?next=/panel"),
  });
  if (inviteError) {
    // Usuario ya confirmado: generar enlace de recuperación como alternativa.
    const { error: linkError } = await admin.auth.admin.generateLink({
      type: "magiclink",
      email,
      options: { redirectTo: siteUrl("/auth/callback?next=/panel") },
    });
    if (linkError) {
      throw new Error(
        inviteError.message.includes("already") || inviteError.message.includes("registered")
          ? `La cuenta ya existe. Pídele que entre en ${siteUrl("/ingresar")}. (${linkError.message})`
          : inviteError.message,
      );
    }
  }

  try {
    await admin
      .from("memberships")
      .update({
        invite_status: "pending",
        invited_email: email,
        invited_at: new Date().toISOString(),
      })
      .eq("id", membershipId);
  } catch {
    /* columnas 021 opcionales */
  }

  return { email };
}