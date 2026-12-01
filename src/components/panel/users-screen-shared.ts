import type { TeamActionState } from "@/server/team-actions";
import type { TeamMember, TeamRole } from "@/server/team";

export const USERS_EMPTY_STATE: TeamActionState = { error: null, ok: null, members: [], roles: [] };

export function mergeTeamFromActions( states: TeamActionState[], initialMembers: TeamMember[], initialRoles: TeamRole[] ): { members: TeamMember[]; roles: TeamRole[] } {
  const pick = <T extends TeamMember[] | TeamRole[]>(field: "members" | "roles", initial: T): T => {
    for (let i = states.length - 1; i >= 0; i--) { const list = states[i][field]; if (list.length) return list as T; }
    return initial;
  };
  return { members: pick("members", initialMembers), roles: pick("roles", initialRoles) };
}

export function teamFeedback(states: TeamActionState[]) {
  let error: string | null = null, ok: string | null = null;
  for (const state of states) {
    if (!error && state.error) error = state.error;
    if (!ok && state.ok) ok = state.ok;
  }
  return { error, ok };
}