"use client";

import { useState } from "react";
import { UsersRolesPanelCreate } from "@/components/panel/users-roles-panel-create";
import { UsersRolesPanelEdit } from "@/components/panel/users-roles-panel-edit";
import { UsersRolesPanelTabs } from "@/components/panel/users-roles-panel-tabs";
import type { TeamRole } from "@/server/team";

export function UsersRolesPanel({
  roles,
  activeRoles,
  saveRoleAction,
  savingRole,
  createAction,
  creating,
  initialSelectedRoleId,
}: {
  roles: TeamRole[];
  activeRoles: TeamRole[];
  saveRoleAction: (formData: FormData) => void;
  savingRole: boolean;
  createAction: (formData: FormData) => void;
  creating: boolean;
  initialSelectedRoleId: string;
}) {
  const [selectedRoleId, setSelectedRoleId] = useState(initialSelectedRoleId);
  const selectedRole = roles.find((role) => role.id === selectedRoleId) ?? roles[0] ?? null;

  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="roles">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Roles</p>
      <h2 id="roles" className="mt-0.5 text-sm font-semibold">
        Parametrizar permisos
      </h2>
      <UsersRolesPanelTabs roles={roles} selectedRole={selectedRole} onSelect={setSelectedRoleId} />

      {selectedRole ? (
        <UsersRolesPanelEdit selectedRole={selectedRole} saveRoleAction={saveRoleAction} savingRole={savingRole} />
      ) : null}

      <UsersRolesPanelCreate createAction={createAction} creating={creating} />
    </section>
  );
}