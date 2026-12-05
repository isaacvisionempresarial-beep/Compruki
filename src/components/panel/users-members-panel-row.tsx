"use client";
import { UsersMembersPanelRowActions } from "@/components/panel/users-members-panel-row-actions";
import { UsersMembersPanelRowProfile } from "@/components/panel/users-members-panel-row-profile";
import type { UsersMembersPanelRowProps } from "@/components/panel/users-members-panel-row-props";

export function UsersMembersPanelRow({
  member, activeRoles, actorUserId, roleUpdateAction, updatingRole, profileUpdateAction, updatingProfile, resendAction, resending, passwordAction, savingPassword, removeAction, removing,
}: UsersMembersPanelRowProps) {
  return (
    <li className="rounded-[12px] border border-line px-3 py-2.5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-ink">{member.name}</p>
          <p className="text-sm text-muted break-all">{member.email || member.userId}</p>
          {member.phone ? <p className="text-sm text-muted">Celular: {member.phone}</p> : null}
          {member.address ? <p className="text-sm text-muted">Dirección: {member.address}</p> : null}
          <p className="mt-1 text-[11px] text-muted">
            {member.roleLabel} ·{" "}
            <span className={member.inviteStatus === "pending" ? "text-warning font-semibold" : "text-success"}>
              {member.inviteStatus === "pending" ? "Pendiente" : "Activo"}
            </span>
            {" · "}desde {new Date(member.createdAt).toLocaleDateString("es-CO")}
            {member.userId === actorUserId ? " · tú" : ""}
          </p>
        </div>
        <UsersMembersPanelRowActions
          member={member}
          activeRoles={activeRoles}
          actorUserId={actorUserId}
          roleUpdateAction={roleUpdateAction}
          updatingRole={updatingRole}
          resendAction={resendAction}
          resending={resending}
          passwordAction={passwordAction}
          savingPassword={savingPassword}
          removeAction={removeAction}
          removing={removing}
        />
      </div>
      {member.inviteStatus === "active" ? (
        <UsersMembersPanelRowProfile member={member} profileUpdateAction={profileUpdateAction} updatingProfile={updatingProfile} />
      ) : null}
    </li>
  );
}