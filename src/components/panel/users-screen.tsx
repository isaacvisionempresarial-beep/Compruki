"use client";

import { useActionState, useMemo } from "react";
import { UsersInvitePanel } from "@/components/panel/users-invite-panel";
import { UsersMembersPanel } from "@/components/panel/users-members-panel";
import { UsersRolesPanel } from "@/components/panel/users-roles-panel";
import {
  USERS_EMPTY_STATE,
  mergeTeamFromActions,
  teamFeedback,
} from "@/components/panel/users-screen-shared";
import {
  createRoleAction,
  inviteTeamMemberAction,
  removeMemberAction,
  resendInviteAction,
  updateMemberRoleAction,
  updateRoleAction,
} from "@/server/team-actions";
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
  const [inviteState, inviteAction, inviting] = useActionState(inviteTeamMemberAction, USERS_EMPTY_STATE);
  const [roleUpdateState, roleUpdateAction, updatingRole] = useActionState(updateMemberRoleAction, USERS_EMPTY_STATE);
  const [removeState, removeAction, removing] = useActionState(removeMemberAction, USERS_EMPTY_STATE);
  const [resendState, resendAction, resending] = useActionState(resendInviteAction, USERS_EMPTY_STATE);
  const [createState, createAction, creating] = useActionState(createRoleAction, USERS_EMPTY_STATE);
  const [saveRoleState, saveRoleAction, savingRole] = useActionState(updateRoleAction, USERS_EMPTY_STATE);

  const actionStates = [
    inviteState,
    roleUpdateState,
    removeState,
    resendState,
    createState,
    saveRoleState,
  ];
  const { members, roles } = mergeTeamFromActions(actionStates, initialMembers, initialRoles);
  const { error: feedbackError, ok: feedbackOk } = teamFeedback(actionStates);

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
        roleUpdateAction={roleUpdateAction}
        updatingRole={updatingRole}
        resendAction={resendAction}
        resending={resending}
        removeAction={removeAction}
        removing={removing}
      />

      <UsersInvitePanel inviteAction={inviteAction} inviting={inviting} activeRoles={activeRoles} />

      <UsersRolesPanel
        roles={roles}
        activeRoles={activeRoles}
        saveRoleAction={saveRoleAction}
        savingRole={savingRole}
        createAction={createAction}
        creating={creating}
        initialSelectedRoleId={initialSelectedRoleId}
      />
    </div>
  );
}