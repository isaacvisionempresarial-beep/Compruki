"use client";

import { PANEL_PERMISSION_META } from "@/lib/panel-permissions";

export function UsersRolesPanelCreate({
  createAction,
  creating,
}: {
  createAction: (formData: FormData) => void;
  creating: boolean;
}) {
  return (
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
  );
}