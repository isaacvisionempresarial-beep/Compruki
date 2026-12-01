"use client";

import { useActionState } from "react";
import { USERS_EMPTY_STATE } from "@/components/panel/users-screen-shared";
import {
  createRoleAction,
  inviteTeamMemberAction,
  removeMemberAction,
  resendInviteAction,
  updateMemberRoleAction,
  updateRoleAction,
} from "@/server/team-actions";

export function useUsersScreenActions() {
  const [inviteState, inviteAction, inviting] = useActionState(inviteTeamMemberAction, USERS_EMPTY_STATE);
  const [roleUpdateState, roleUpdateAction, updatingRole] = useActionState(updateMemberRoleAction, USERS_EMPTY_STATE);
  const [removeState, removeAction, removing] = useActionState(removeMemberAction, USERS_EMPTY_STATE);
  const [resendState, resendAction, resending] = useActionState(resendInviteAction, USERS_EMPTY_STATE);
  const [createState, createAction, creating] = useActionState(createRoleAction, USERS_EMPTY_STATE);
  const [saveRoleState, saveRoleAction, savingRole] = useActionState(updateRoleAction, USERS_EMPTY_STATE);

  return {
    inviteState,
    inviteAction,
    inviting,
    roleUpdateState,
    roleUpdateAction,
    updatingRole,
    removeState,
    removeAction,
    removing,
    resendState,
    resendAction,
    resending,
    createState,
    createAction,
    creating,
    saveRoleState,
    saveRoleAction,
    savingRole,
    actionStates: [inviteState, roleUpdateState, removeState, resendState, createState, saveRoleState],
  };
}
