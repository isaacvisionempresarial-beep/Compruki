"use client";

import { PANEL_PERMISSION_META } from "@/lib/panel-permissions";
import type { TeamRole } from "@/server/team";

export function UsersRolesPanelEdit({
  selectedRole,
  saveRoleAction,
  savingRole,
}: {
  selectedRole: TeamRole;
  saveRoleAction: (formData: FormData) => void;
  savingRole: boolean;
}) {
  return (
    <form key={selectedRole.id} action={saveRoleAction} className="mt-4 space-y-3">
      <input type="hidden" name="roleId" value={selectedRole.id} />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Nombre</span>
          <input
            name="label"
            defaultValue={selectedRole.label}
            required
            className="h-10 rounded-[10px] border border-line bg-canvas px-3"
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Estado</span>
          <select
            name="active"
            defaultValue={selectedRole.active ? "true" : "false"}
            disabled={selectedRole.key === "owner"}
            className="h-10 rounded-[10px] border border-line bg-canvas px-2 disabled:opacity-60"
          >
            <option value="true">Activo</option>
            <option value="false">Inactivo</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1 text-sm">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Descripción</span>
        <input
          name="description"
          defaultValue={selectedRole.description}
          className="h-10 rounded-[10px] border border-line bg-canvas px-3"
        />
      </label>
      <fieldset className="grid gap-2 sm:grid-cols-2">
        <legend className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Permisos</legend>
        {PANEL_PERMISSION_META.map((perm) => {
          const lockedOwner =
            selectedRole.key === "owner" && (perm.key === "users_manage" || perm.key === "store_settings");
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
      <button
        type="submit"
        disabled={savingRole}
        className="h-10 rounded-[10px] bg-ink px-4 text-sm font-semibold text-canvas disabled:opacity-50"
      >
        {savingRole ? "Guardando…" : "Guardar rol"}
      </button>
    </form>
  );
}