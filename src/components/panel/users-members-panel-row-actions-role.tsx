import type { TeamRole } from "@/server/team";

export function UsersMembersPanelRowActionsRole({
  membershipId,
  activeRoles,
  defaultRoleId,
  roleUpdateAction,
  updatingRole,
}: {
  membershipId: string;
  activeRoles: TeamRole[];
  defaultRoleId: string;
  roleUpdateAction: (formData: FormData) => void;
  updatingRole: boolean;
}) {
  return (
    <form action={roleUpdateAction} className="flex items-center gap-2">
      <input type="hidden" name="membershipId" value={membershipId} />
      <label className="sr-only" htmlFor={`role-${membershipId}`}>
        Rol
      </label>
      <select
        id={`role-${membershipId}`}
        name="roleId"
        defaultValue={defaultRoleId}
        className="h-9 rounded-[10px] border border-line bg-canvas px-2 text-sm"
      >
        {activeRoles.map((role) => (
          <option key={role.id} value={role.id}>
            {role.label}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={updatingRole}
        className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold hover:bg-subtle disabled:opacity-50"
      >
        Guardar
      </button>
    </form>
  );
}