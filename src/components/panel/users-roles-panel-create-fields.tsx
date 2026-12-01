"use client";

import { UsersRolesPanelCreatePermissions } from "@/components/panel/users-roles-panel-create-permissions";

export function UsersRolesPanelCreateFields() {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm"><span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Nombre</span>
          <input name="label" required placeholder="Logística" className="h-10 rounded-[10px] border border-line bg-canvas px-3" /></label>
        <label className="grid gap-1 text-sm">
          <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Descripción</span>
          <input name="description" placeholder="Solo pedidos y WhatsApp" className="h-10 rounded-[10px] border border-line bg-canvas px-3" /></label>
      </div>
      <UsersRolesPanelCreatePermissions />
    </>
  );
}
