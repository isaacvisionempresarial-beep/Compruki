import type { TeamActionState } from "@/server/team-actions";
import type { TeamMember, TeamRole } from "@/server/team";

export const USERS_EMPTY_STATE: TeamActionState = { error: null, ok: null, members: [], roles: [] };

export function mergeTeamFromActions(
  states: TeamActionState[],
  initialMembers: TeamMember[],
  initialRoles: TeamRole[],
): { members: TeamMember[]; roles: TeamRole[] } {
  const pick = <T extends TeamMember[] | TeamRole[]>(field: "members" | "roles", initial: T): T => {
    for (let i = states.length - 1; i >= 0; i--) {
      const list = states[i][field];
      if (list.length) return list as T;
    }
    return initial;
  };
  const members = pick("members", initialMembers);
  const roles = pick("roles", initialRoles);
  return { members, roles };
}

export function teamFeedback(states: TeamActionState[]) {
  let error: string | null = null;
  let ok: string | null = null;
  for (const state of states) {
    if (!error && state.error) error = state.error;
    if (!ok && state.ok) ok = state.ok;
  }
  return { error, ok };
}