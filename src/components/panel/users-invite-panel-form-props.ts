import type { TeamRole } from "@/server/team";

export type UsersInvitePanelFormProps = {
  inviteAction: (formData: FormData) => void;
  inviting: boolean;
  activeRoles: TeamRole[];
};