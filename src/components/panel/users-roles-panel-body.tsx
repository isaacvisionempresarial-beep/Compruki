import { useState } from "react";
import { UsersRolesPanelEdit } from "@/components/panel/users-roles-panel-edit";
import { UsersRolesPanelTabs } from "@/components/panel/users-roles-panel-tabs";
import type { UsersRolesPanelProps } from "@/components/panel/users-roles-panel-props";

export function UsersRolesPanelBody({ roles, saveRoleAction, savingRole, initialSelectedRoleId }: Pick<UsersRolesPanelProps, "roles" | "saveRoleAction" | "savingRole" | "initialSelectedRoleId">) {
  const [selectedRoleId, setSelectedRoleId] = useState(initialSelectedRoleId);
  const selectedRole = roles.find((role) => role.id === selectedRoleId) ?? roles[0] ?? null;
  return (
    <>
      <UsersRolesPanelTabs roles={roles} selectedRole={selectedRole} onSelect={setSelectedRoleId} />
      {selectedRole ? (<UsersRolesPanelEdit selectedRole={selectedRole} saveRoleAction={saveRoleAction} savingRole={savingRole} />) : null}
    </>
  );
}
