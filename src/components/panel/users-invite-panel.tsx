"use client";

import type { TeamRole } from "@/server/team";

export function UsersInvitePanel({
  inviteAction,
  inviting,
  activeRoles,
}: {
  inviteAction: (formData: FormData) => void;
  inviting: boolean;
  activeRoles: TeamRole[];
}) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="invitar">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Invitar</p>
      <h2 id="invitar" className="mt-0.5 text-sm font-semibold">
        Nuevo acceso por correo
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted">
        Supabase envía el enlace de invitación. Si no llega, revisa Authentication → SMTP y usa Reenviar en el equipo. Si la
        cuenta ya existe, solo se agrega el acceso.
      </p>
      <form action={inviteAction} className="mt-3 grid gap-3 sm:grid-cols-[1fr_10rem_auto]">
        <label className="grid gap-1 text-sm sm:col-span-1">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Correo</span>
          <input
            name="email"
            type="email"
            required
            placeholder="operador@tucomercio.com"
            className="h-10 rounded-[10px] border border-line bg-canvas px-3"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Rol</span>
          <select
            name="roleId"
            required
            defaultValue={activeRoles.find((r) => r.key === "operator")?.id || activeRoles[0]?.id || ""}
            className="h-10 rounded-[10px] border border-line bg-canvas px-2"
          >
            {activeRoles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.label}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={inviting || activeRoles.length === 0}
            className="h-10 w-full rounded-[10px] bg-ink px-4 text-sm font-semibold text-canvas disabled:opacity-50 sm:w-auto"
          >
            {inviting ? "Enviando…" : "Invitar"}
          </button>
        </div>
      </form>
    </section>
  );
}