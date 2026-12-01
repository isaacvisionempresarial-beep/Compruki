import type { UsersInvitePanelFormProps } from "@/components/panel/users-invite-panel-form-props";

export function UsersInvitePanelFormRole({ activeRoles }: Pick<UsersInvitePanelFormProps, "activeRoles">) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Rol</span>
      <select name="roleId" required defaultValue={activeRoles.find((r) => r.key === "operator")?.id || activeRoles[0]?.id || ""} className="h-10 rounded-[10px] border border-line bg-canvas px-2">
        {activeRoles.map((role) => <option key={role.id} value={role.id}>{role.label}</option>)}
      </select>
    </label>
  );
}
