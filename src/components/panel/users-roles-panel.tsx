"use client";

import { UsersRolesPanelBody } from "@/components/panel/users-roles-panel-body";
import { UsersRolesPanelCreate } from "@/components/panel/users-roles-panel-create";
import type { UsersRolesPanelProps } from "@/components/panel/users-roles-panel-props";

export function UsersRolesPanel({ createAction, creating, ...body }: UsersRolesPanelProps) {
  return (
    <section className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-3 py-3" aria-labelledby="roles">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Roles</p>
      <h2 id="roles" className="mt-0.5 text-sm font-semibold">Parametrizar permisos</h2>
      <UsersRolesPanelBody {...body} />
      <UsersRolesPanelCreate createAction={createAction} creating={creating} />
    </section>
  );
}
