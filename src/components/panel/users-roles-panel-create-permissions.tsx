"use client";

import { PANEL_PERMISSION_META } from "@/lib/panel-permissions";

export function UsersRolesPanelCreatePermissions() {
  return (
    <fieldset className="grid gap-2 sm:grid-cols-2">
      <legend className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Permisos iniciales</legend>
      {PANEL_PERMISSION_META.map((perm) => (
        <label key={perm.key} className="flex items-start gap-2 rounded-[10px] border border-line px-3 py-2 text-sm">
          <input type="checkbox" name={`perm_${perm.key}`} value="true" defaultChecked={perm.key === "whatsapp_manage"} className="mt-1" />
          <span><span className="font-semibold text-ink">{perm.label}</span><span className="mt-0.5 block text-xs text-muted">{perm.hint}</span></span>
        </label>
      ))}
    </fieldset>
  );
}
