"use client";

import { useMemo } from "react";
import { UsersInvitePanel } from "@/components/panel/users-invite-panel";
import { UsersMembersPanel } from "@/components/panel/users-members-panel";
import { UsersRolesPanel } from "@/components/panel/users-roles-panel";
import { mergeTeamFromActions, teamFeedback } from "@/components/panel/users-screen-shared";
import { useUsersScreenActions } from "@/components/panel/use-users-screen-actions";
import type { TeamMember, TeamRole } from "@/server/team";

export function UsersScreen({
  initialMembers,
  initialRoles,
  actorUserId,
}: {
  initialMembers: TeamMember[];
  initialRoles: TeamRole[];
  actorUserId: string;
}) {
  const actions = useUsersScreenActions();
  const { members, roles } = mergeTeamFromActions(actions.actionStates, initialMembers, initialRoles);
  const { error: feedbackError, ok: feedbackOk } = teamFeedback(actions.actionStates);
  const activeRoles = useMemo(() => roles.filter((role) => role.active), [roles]);
  const initialSelectedRoleId = activeRoles[0]?.id ?? roles[0]?.id ?? "";

  return (
    <div className="mx-auto max-w-[1100px] pb-8">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Sistema</p>
      <h1 className="mt-0.5 text-[24px] leading-7 font-extrabold tracking-tight">Usuarios y roles</h1>
      <p className="mt-1 max-w-2xl text-sm leading-5 text-muted">
        Invita al equipo, asigna roles y parametriza qué puede hacer cada uno en el panel.
      </p>

      {feedbackError ? <p className="mt-4 text-sm text-danger">{feedbackError}</p> : null}
      {feedbackOk ? <p className="mt-4 text-sm text-success">{feedbackOk}</p> : null}

      <UsersMembersPanel
        members={members}
        activeRoles={activeRoles}
        actorUserId={actorUserId}
        roleUpdateAction={actions.roleUpdateAction}
        updatingRole={actions.updatingRole}
        resendAction={actions.resendAction}
        resending={actions.resending}
        removeAction={actions.removeAction}
        removing={actions.removing}
      />

      <UsersInvitePanel
        inviteAction={actions.inviteAction}
        inviting={actions.inviting}
        activeRoles={activeRoles}
      />

      <UsersRolesPanel
        roles={roles}
        activeRoles={activeRoles}
        saveRoleAction={actions.saveRoleAction}
        savingRole={actions.savingRole}
        createAction={actions.createAction}
        creating={actions.creating}
        initialSelectedRoleId={initialSelectedRoleId}
      />
    </div>
  );
}
