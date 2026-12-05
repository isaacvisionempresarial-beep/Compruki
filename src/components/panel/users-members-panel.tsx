"use client";
import { UsersMembersPanelRow } from "@/components/panel/users-members-panel-row";
import type { UsersMembersPanelProps } from "@/components/panel/users-members-panel-props";

export function UsersMembersPanel({
  members, activeRoles, actorUserId, roleUpdateAction, updatingRole, profileUpdateAction, updatingProfile, resendAction, resending, passwordAction, savingPassword, removeAction, removing,
}: UsersMembersPanelProps) {
  return (
    <section className="elevate-1 mt-5 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="equipo">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Equipo</p>
      <h2 id="equipo" className="mt-0.5 text-sm font-semibold">Quién tiene acceso</h2>
      {members.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Aún no hay miembros. Invita el primero abajo.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {members.map((member) => (
            <UsersMembersPanelRow
              key={member.membershipId}
              member={member}
              activeRoles={activeRoles}
              actorUserId={actorUserId}
              roleUpdateAction={roleUpdateAction}
              updatingRole={updatingRole}
              profileUpdateAction={profileUpdateAction}
              updatingProfile={updatingProfile}
              resendAction={resendAction}
              resending={resending}
              passwordAction={passwordAction}
              savingPassword={savingPassword}
              removeAction={removeAction}
              removing={removing}
            />
          ))}
        </ul>
      )}
    </section>
  );
}