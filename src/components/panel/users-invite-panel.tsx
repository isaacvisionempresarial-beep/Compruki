"use client";
import type { TeamRole } from "@/server/team";
import { UsersInvitePanelForm } from "@/components/panel/users-invite-panel-form";

export function UsersInvitePanel({ inviteAction, inviting, activeRoles }: { inviteAction: (formData: FormData) => void; inviting: boolean; activeRoles: TeamRole[] }) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="invitar">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Invitar</p>
      <h2 id="invitar" className="mt-0.5 text-sm font-semibold">Nuevo acceso al panel</h2>
      <p className="mt-1 text-xs leading-5 text-muted">Solo personas que invites aquí pueden entrar a /ingresar con correo y contraseña. No usa Google. Anota la clave y compártela con el operador.</p>
      <UsersInvitePanelForm inviteAction={inviteAction} inviting={inviting} activeRoles={activeRoles} />
    </section>
  );
}