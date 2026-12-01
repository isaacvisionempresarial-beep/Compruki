"use client";

import { useMemo } from "react";
import { UsersInvitePanel } from "@/components/panel/users-invite-panel";
import { UsersMembersPanel } from "@/components/panel/users-members-panel";
import { UsersRolesPanel } from "@/components/panel/users-roles-panel";
import { UsersScreenHeader } from "@/components/panel/users-screen-header";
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
      <UsersScreenHeader feedbackError={feedbackError} feedbackOk={feedbackOk} />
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
