"use client";

import { useState } from "react";
import { PANEL_PERMISSION_META } from "@/lib/panel-permissions";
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
      <div className="mt-3 flex flex-wrap gap-2">
        {roles.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => setSelectedRoleId(role.id)}
            className={`rounded-[10px] border px-3 py-1.5 text-sm font-semibold ${
              selectedRole?.id === role.id
                ? "border-accent bg-accent-tint text-ink"
                : "border-line bg-canvas text-muted hover:text-ink"
            }`}
          >
            {role.label}
            {!role.active ? " (off)" : ""}
          </button>
        ))}
      </div>

      {selectedRole ? (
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
      ) : null}

      <form action={createAction} className="mt-6 border-t border-line pt-4 space-y-3">
        <h3 className="text-sm font-semibold">Crear rol</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Nombre</span>
            <input name="label" required placeholder="Logística" className="h-10 rounded-[10px] border border-line bg-canvas px-3" />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Descripción</span>
            <input
              name="description"
              placeholder="Solo pedidos y WhatsApp"
              className="h-10 rounded-[10px] border border-line bg-canvas px-3"
            />
          </label>
        </div>
        <fieldset className="grid gap-2 sm:grid-cols-2">
          <legend className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Permisos iniciales</legend>
          {PANEL_PERMISSION_META.map((perm) => (
            <label key={perm.key} className="flex items-start gap-2 rounded-[10px] border border-line px-3 py-2 text-sm">
              <input
                type="checkbox"
                name={`perm_${perm.key}`}
                value="true"
                defaultChecked={perm.key === "whatsapp_manage"}
                className="mt-1"
              />
              <span>
                <span className="font-semibold text-ink">{perm.label}</span>
                <span className="mt-0.5 block text-xs text-muted">{perm.hint}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <button
          type="submit"
          disabled={creating}
          className="h-10 rounded-[10px] border border-line px-4 text-sm font-semibold hover:bg-subtle disabled:opacity-50"
        >
          {creating ? "Creando…" : "Crear rol"}
        </button>
      </form>
    </section>
  );
}