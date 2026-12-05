import type { TeamMember, TeamRole } from "@/server/team";
export type UsersMembersPanelRowProps = {
  member: TeamMember;
  activeRoles: TeamRole[];
  actorUserId: string;
  roleUpdateAction: (formData: FormData) => void;
  updatingRole: boolean;
  profileUpdateAction: (formData: FormData) => void;
  updatingProfile: boolean;
  resendAction: (formData: FormData) => void;
  resending: boolean;
  passwordAction: (formData: FormData) => void;
  savingPassword: boolean;
  removeAction: (formData: FormData) => void;
  removing: boolean;
};