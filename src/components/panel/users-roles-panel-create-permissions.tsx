"use client";
import { PANEL_PERMISSION_META, isMenuPermission } from "@/lib/panel-permissions";

export function UsersRolesPanelCreatePermissions() {
  return (
    <div className="grid gap-4">
      {(["menu", "action"] as const).map((group) => (
        <fieldset key={group} className="grid gap-2 sm:grid-cols-2">
          <legend className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">
            {group === "menu" ? "Menús iniciales" : "Acciones iniciales"}
          </legend>
          {PANEL_PERMISSION_META.filter((perm) => perm.group === group).map((perm) => (
            <label key={perm.key} className="flex items-start gap-2 rounded-[10px] border border-line px-3 py-2 text-sm">
              <input
                type="checkbox"
                name={`perm_${perm.key}`}
                value="true"
                defaultChecked={isMenuPermission(perm.key) || perm.key === "whatsapp_manage"}
                className="mt-1"
              />
              <span>
                <span className="font-semibold text-ink">{perm.label}</span>
                <span className="mt-0.5 block text-xs text-muted">{perm.hint}</span>
              </span>
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  );
}