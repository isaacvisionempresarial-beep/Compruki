import { normalizePermissions, type PanelPermissions } from "@/lib/panel-permissions";

export type TeamMember = {
  membershipId: string;
  userId: string;
  email: string;
  name: string;
  roleId: string | null;
  roleKey: string;
  roleLabel: string;
  inviteStatus: "pending" | "active";
  invitedAt: string | null;
  createdAt: string;
};

export type TeamRole = {
  id: string;
  key: string;
  label: string;
  description: string;
  permissions: PanelPermissions;
  isSystem: boolean;
  active: boolean;
};

export type RoleRow = {
  id: string;
  key: string;
  label: string;
  description: string;
  permissions: unknown;
  is_system: boolean;
  active: boolean;
};

export function mapRole(row: RoleRow): TeamRole {
  return {
    id: row.id,
    key: row.key,
    label: row.label,
    description: row.description || "",
    permissions: normalizePermissions(row.permissions),
    isSystem: Boolean(row.is_system),
    active: row.active !== false,
  };
}
