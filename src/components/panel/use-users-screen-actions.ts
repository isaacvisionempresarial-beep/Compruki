"use client";
import { useActionState } from "react";
import { USERS_EMPTY_STATE } from "@/components/panel/users-screen-shared";
import { createRoleAction } from "@/server/team-actions-roles";
import { inviteTeamMemberAction } from "@/server/team-actions-members-invite";
import { removeMemberAction } from "@/server/team-actions-members-access-remove";
import { resendInviteAction } from "@/server/team-actions-members-access";
import { setMemberPasswordAction } from "@/server/team-actions-members-password";
import { updateMemberProfileAction } from "@/server/team-actions-members-profile";
import { updateMemberRoleAction } from "@/server/team-actions-members-role";
import { updateRoleAction } from "@/server/team-actions-roles-update";

export function useUsersScreenActions() {
  const [inviteState, inviteAction, inviting] = useActionState(inviteTeamMemberAction, USERS_EMPTY_STATE);
  const [roleUpdateState, roleUpdateAction, updatingRole] = useActionState(updateMemberRoleAction, USERS_EMPTY_STATE);
  const [profileUpdateState, profileUpdateAction, updatingProfile] = useActionState(updateMemberProfileAction, USERS_EMPTY_STATE);
  const [removeState, removeAction, removing] = useActionState(removeMemberAction, USERS_EMPTY_STATE);
  const [resendState, resendAction, resending] = useActionState(resendInviteAction, USERS_EMPTY_STATE);
  const [passwordState, passwordAction, savingPassword] = useActionState(setMemberPasswordAction, USERS_EMPTY_STATE);
  const [createState, createAction, creating] = useActionState(createRoleAction, USERS_EMPTY_STATE);
  const [saveRoleState, saveRoleAction, savingRole] = useActionState(updateRoleAction, USERS_EMPTY_STATE);
  return {
    inviteState, inviteAction, inviting,
    roleUpdateState, roleUpdateAction, updatingRole,
    profileUpdateState, profileUpdateAction, updatingProfile,
    removeState, removeAction, removing,
    resendState, resendAction, resending,
    passwordState, passwordAction, savingPassword,
    createState, createAction, creating,
    saveRoleState, saveRoleAction, savingRole,
    actionStates: [inviteState, roleUpdateState, profileUpdateState, removeState, resendState, passwordState, createState, saveRoleState],
  };
}