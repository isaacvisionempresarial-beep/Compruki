"use client";
import { UsersInvitePanel } from "@/components/panel/users-invite-panel";
import { UsersMembersPanel } from "@/components/panel/users-members-panel";
import { UsersRolesPanel } from "@/components/panel/users-roles-panel";
import { UsersScreenHeader } from "@/components/panel/users-screen-header";
import type { UsersScreenProps } from "@/components/panel/users-screen-props";
import { useUsersScreenDerived } from "@/components/panel/use-users-screen-derived";

export function UsersScreen({ initialMembers, initialRoles, actorUserId }: UsersScreenProps) {
  const { actions, members, roles, feedbackError, feedbackOk, activeRoles, initialSelectedRoleId } = useUsersScreenDerived({ initialMembers, initialRoles });
  return (
    <div className="mx-auto max-w-[1100px] pb-8">
      <UsersScreenHeader feedbackError={feedbackError} feedbackOk={feedbackOk} />
      <UsersMembersPanel
        members={members}
        activeRoles={activeRoles}
        actorUserId={actorUserId}
        roleUpdateAction={actions.roleUpdateAction}
        updatingRole={actions.updatingRole}
        profileUpdateAction={actions.profileUpdateAction}
        updatingProfile={actions.updatingProfile}
        resendAction={actions.resendAction}
        resending={actions.resending}
        passwordAction={actions.passwordAction}
        savingPassword={actions.savingPassword}
        removeAction={actions.removeAction}
        removing={actions.removing}
      />
      <UsersInvitePanel inviteAction={actions.inviteAction} inviting={actions.inviting} activeRoles={activeRoles} />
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