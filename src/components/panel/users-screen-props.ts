import type { TeamMember, TeamRole } from "@/server/team";

export type UsersScreenProps = {
  initialMembers: TeamMember[];
  initialRoles: TeamRole[];
  actorUserId: string;
};