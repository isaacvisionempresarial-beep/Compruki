import type { TeamMember, TeamRole } from "@/server/team";

export type UsersMembersPanelProps = {
  members: TeamMember[];
  activeRoles: TeamRole[];
  actorUserId: string;
  roleUpdateAction: (formData: FormData) => void;
  updatingRole: boolean;
  resendAction: (formData: FormData) => void;
  resending: boolean;
  removeAction: (formData: FormData) => void;
  removing: boolean;
};