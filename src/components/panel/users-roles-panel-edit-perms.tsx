"use client";
import { PANEL_PERMISSION_META } from "@/lib/panel-permissions";
import type { TeamRole } from "@/server/team";

function PermGroup({ title, selectedRole, group }: { title: string; selectedRole: TeamRole; group: "action" | "menu" }) {
  const items = PANEL_PERMISSION_META.filter((perm) => perm.group === group);
  return (
    <fieldset className="grid gap-2 sm:grid-cols-2">
      <legend className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">{title}</legend>
      {items.map((perm) => {
        const lockedOwner =
          selectedRole.key === "owner" &&
          (perm.key === "users_manage" || perm.key === "store_settings" || perm.key === "menu_usuarios");
        return (
          <label key={perm.key} className="flex items-start gap-2 rounded-[10px] border border-line px-3 py-2 text-sm">
            <input
              type="checkbox"
              name={`perm_${perm.key}`}
              value="true"
              defaultChecked={selectedRole.permissions[perm.key]}
              disabled={lockedOwner}
              className="mt-1"
            />
            <span>
              <span className="font-semibold text-ink">{perm.label}</span>
              <span className="mt-0.5 block text-xs text-muted">{perm.hint}</span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

export function UsersRolesPanelEditPerms({ selectedRole }: { selectedRole: TeamRole }) {
  return (
    <div className="grid gap-4">
      <PermGroup title="Menús del panel" selectedRole={selectedRole} group="menu" />
      <PermGroup title="Acciones" selectedRole={selectedRole} group="action" />
    </div>
  );
}