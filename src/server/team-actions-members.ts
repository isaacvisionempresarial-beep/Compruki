"use server";

import { revalidatePath } from "next/cache";
import { assertPermission } from "@/server/panel-auth";
import { inviteTeamMember, removeMember, resendTeamInvite, updateMemberRole } from "@/server/team";
import { teamActionsSnapshot } from "@/server/team-actions-shared";
import type { TeamActionState } from "@/server/team-actions-types";

export async function inviteTeamMemberAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para invitar usuarios.", ok: null, members: [], roles: [] };

  try {
    const email = String(formData.get("email") || "");
    const roleId = String(formData.get("roleId") || "");
    if (!roleId) {
      const data = await teamActionsSnapshot(access.tenantId);
      return { error: "Elige un rol.", ok: null, ...data };
    }
    const result = await inviteTeamMember(access.tenantId, { email, roleId });
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: null,
      ok: result.invited
        ? `Invitación enviada a ${email.trim().toLowerCase()}.`
        : `Acceso agregado para ${email.trim().toLowerCase()} (ya tenía cuenta).`,
      ...data,
    };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo invitar.",
      ok: null,
      ...data,
    };
  }
}

export async function updateMemberRoleAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para cambiar roles.", ok: null, members: [], roles: [] };

  try {
    await updateMemberRole(
      access.tenantId,
      String(formData.get("membershipId") || ""),
      String(formData.get("roleId") || ""),
    );
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return { error: null, ok: "Rol actualizado.", ...data };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo actualizar el rol.",
      ok: null,
      ...data,
    };
  }
}

export async function resendInviteAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para reenviar invitaciones.", ok: null, members: [], roles: [] };

  try {
    const result = await resendTeamInvite(access.tenantId, String(formData.get("membershipId") || ""));
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: null,
      ok: `Invitación reenviada a ${result.email}. Si no llega, revisa SMTP en Supabase Auth.`,
      ...data,
    };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo reenviar.",
      ok: null,
      ...data,
    };
  }
}

export async function removeMemberAction(
  _state: TeamActionState,
  formData: FormData,
): Promise<TeamActionState> {
  const access = await assertPermission("users_manage");
  if (!access) return { error: "No tienes permiso para quitar usuarios.", ok: null, members: [], roles: [] };

  try {
    await removeMember(access.tenantId, String(formData.get("membershipId") || ""), access.user.id);
    revalidatePath("/panel/usuarios");
    const data = await teamActionsSnapshot(access.tenantId);
    return { error: null, ok: "Acceso eliminado.", ...data };
  } catch (error) {
    const data = await teamActionsSnapshot(access.tenantId);
    return {
      error: error instanceof Error ? error.message : "No se pudo quitar el acceso.",
      ok: null,
      ...data,
    };
  }
}