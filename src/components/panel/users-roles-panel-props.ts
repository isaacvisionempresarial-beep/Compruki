import type { TeamRole } from "@/server/team";

export type UsersRolesPanelProps = {
  roles: TeamRole[]; activeRoles: TeamRole[]; saveRoleAction: (formData: FormData) => void; savingRole: boolean;
  createAction: (formData: FormData) => void; creating: boolean; initialSelectedRoleId: string;
};
