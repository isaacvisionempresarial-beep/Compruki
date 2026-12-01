"use client";

import { UsersMembersPanelRowActions } from "@/components/panel/users-members-panel-row-actions";
import type { TeamMember, TeamRole } from "@/server/team";

export function UsersMembersPanelRow({
  member,
  activeRoles,
  actorUserId,
  roleUpdateAction,
  updatingRole,
  resendAction,
  resending,
  removeAction,
  removing,
}: {
  member: TeamMember;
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
    <li className="rounded-[12px] border border-line px-3 py-2.5">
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
        <UsersMembersPanelRowActions
          member={member}
          activeRoles={activeRoles}
          actorUserId={actorUserId}
          roleUpdateAction={roleUpdateAction}
          updatingRole={updatingRole}
          resendAction={resendAction}
          resending={resending}
          removeAction={removeAction}
          removing={removing}
        />
      </div>
    </li>
  );
}
