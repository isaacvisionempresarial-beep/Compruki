"use client";

import type { TeamMember, TeamRole } from "@/server/team";

export function UsersMembersPanel({
  members,
  activeRoles,
  actorUserId,
  roleUpdateAction,
  updatingRole,
  resendAction,
  resending,
  removeAction,
  removing,
}: {
  members: TeamMember[];
  activeRoles: TeamRole[];
  actorUserId: string;
  roleUpdateAction: (formData: FormData) => void;
  updatingRole: boolean;
  resendAction: (formData: FormData) => void;
  resending: boolean;
  removeAction: (formData: FormData) => void;
  removing: boolean;
}) {
  return (
    <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="equipo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Equipo</p>
      <h2 id="equipo" className="mt-0.5 text-sm font-semibold">
        Quién tiene acceso
      </h2>
      {members.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Aún no hay miembros. Invita el primero abajo.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {members.map((member) => (
            <li key={member.membershipId} className="rounded-[12px] border border-line px-3 py-2.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{member.name}</p>
                  <p className="text-sm text-muted break-all">{member.email || member.userId}</p>
                  <p className="mt-1 text-[11px] text-muted">
                    {member.roleLabel} ·{" "}
                    <span className={member.inviteStatus === "pending" ? "text-warning font-semibold" : "text-success"}>
                      {member.inviteStatus === "pending" ? "Pendiente" : "Activo"}
                    </span>
                    {" · "}
                    desde {new Date(member.createdAt).toLocaleDateString("es-CO")}
                    {member.userId === actorUserId ? " · tú" : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <form action={roleUpdateAction} className="flex items-center gap-2">
                    <input type="hidden" name="membershipId" value={member.membershipId} />
                    <label className="sr-only" htmlFor={`role-${member.membershipId}`}>
                      Rol
                    </label>
                    <select
                      id={`role-${member.membershipId}`}
                      name="roleId"
                      defaultValue={member.roleId ?? ""}
                      className="h-9 rounded-[10px] border border-line bg-canvas px-2 text-sm"
                    >
                      {activeRoles.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      disabled={updatingRole}
                      className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold hover:bg-subtle disabled:opacity-50"
                    >
                      Guardar
                    </button>
                  </form>
                  {member.inviteStatus === "pending" || !member.email ? (
                    <form action={resendAction}>
                      <input type="hidden" name="membershipId" value={member.membershipId} />
                      <button
                        type="submit"
                        disabled={resending}
                        className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold hover:bg-subtle disabled:opacity-50"
                      >
                        Reenviar
                      </button>
                    </form>
                  ) : null}
                  {member.userId !== actorUserId ? (
                    <form action={removeAction}>
                      <input type="hidden" name="membershipId" value={member.membershipId} />
                      <button
                        type="submit"
                        disabled={removing}
                        className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold text-danger hover:bg-danger-tint disabled:opacity-50"
                      >
                        Quitar
                      </button>
                    </form>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}