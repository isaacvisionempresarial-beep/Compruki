"use client";

import { UsersRolesPanelCreateFields } from "@/components/panel/users-roles-panel-create-fields";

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
      <UsersRolesPanelCreateFields />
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
