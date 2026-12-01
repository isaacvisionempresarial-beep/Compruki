import type { TeamRole } from "@/server/team";

export type UsersRolesPanelEditProps = {
  selectedRole: TeamRole;
  saveRoleAction: (formData: FormData) => void;
  savingRole: boolean;
};