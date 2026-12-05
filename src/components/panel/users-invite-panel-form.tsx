"use client";
import { UsersInvitePanelFormRole } from "@/components/panel/users-invite-panel-form-role";
import type { UsersInvitePanelFormProps } from "@/components/panel/users-invite-panel-form-props";

export function UsersInvitePanelForm({ inviteAction, inviting, activeRoles }: UsersInvitePanelFormProps) {
  return (
    <form action={inviteAction} className="mt-3 grid gap-3 sm:grid-cols-[1fr_10rem_1fr_auto]">
      <label className="grid gap-1 text-sm">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Correo</span>
        <input name="email" type="email" required placeholder="operador@tucomercio.com" className="h-10 rounded-[10px] border border-line bg-canvas px-3" />
      </label>
      <UsersInvitePanelFormRole activeRoles={activeRoles} />
      <label className="grid gap-1 text-sm">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Contraseña</span>
        <input name="password" type="text" required minLength={8} placeholder="Mín. 8 caracteres" autoComplete="new-password" className="h-10 rounded-[10px] border border-line bg-canvas px-3" />
      </label>
      <div className="flex items-end">
        <button type="submit" disabled={inviting || activeRoles.length === 0} className="h-10 w-full rounded-[10px] bg-ink px-4 text-sm font-semibold text-canvas disabled:opacity-50 sm:w-auto">
          {inviting ? "Guardando…" : "Crear acceso"}
        </button>
      </div>
    </form>
  );
}