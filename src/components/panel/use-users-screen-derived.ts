"use client";

import { useMemo } from "react";
import type { UsersScreenProps } from "@/components/panel/users-screen-props";
import { mergeTeamFromActions, teamFeedback } from "@/components/panel/users-screen-shared";
import { useUsersScreenActions } from "@/components/panel/use-users-screen-actions";

export function useUsersScreenDerived({ initialMembers, initialRoles }: Pick<UsersScreenProps, "initialMembers" | "initialRoles">) {
  const actions = useUsersScreenActions();
  const { members, roles } = mergeTeamFromActions(actions.actionStates, initialMembers, initialRoles);
  const { error: feedbackError, ok: feedbackOk } = teamFeedback(actions.actionStates);
  const activeRoles = useMemo(() => roles.filter((role) => role.active), [roles]);
  const initialSelectedRoleId = activeRoles[0]?.id ?? roles[0]?.id ?? "";
  return { actions, members, roles, feedbackError, feedbackOk, activeRoles, initialSelectedRoleId };
}
