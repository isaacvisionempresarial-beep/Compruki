"use client";
import type { TeamRole } from "@/server/team";
import { UsersInvitePanelForm } from "@/components/panel/users-invite-panel-form";

export function UsersInvitePanel({ inviteAction, inviting, activeRoles }: { inviteAction: (formData: FormData) => void; inviting: boolean; activeRoles: TeamRole[] }) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="invitar">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Invitar</p>
      <h2 id="invitar" className="mt-0.5 text-sm font-semibold">Nuevo acceso por correo</h2>
      <p className="mt-1 text-xs leading-5 text-muted">Si el correo es nuevo, Supabase manda la invitación. Si ya tiene cuenta, le enviamos un enlace de acceso (o puede entrar en /ingresar con Google). Si no llega, revisa Authentication → SMTP y usa Reenviar.</p>
      <UsersInvitePanelForm inviteAction={inviteAction} inviting={inviting} activeRoles={activeRoles} />
    </section>
  );
}