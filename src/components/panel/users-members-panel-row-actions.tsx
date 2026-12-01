import type { TeamMember, TeamRole } from "@/server/team";
import { UsersMembersPanelRowActionsExtra } from "@/components/panel/users-members-panel-row-actions-extra";

export function UsersMembersPanelRowActions({
  member,
  activeRoles,
  actorUserId,
  roleUpdateAction,
  updatingRole,
  resendAction,
  resending,
  removeAction,
  removing,
}: {
  member: TeamMember;
  activeRoles: TeamRole[];
  actorUserId: string;
  roleUpdateAction: (formData: FormData) => void;
  updatingRole: boolean;
  resendAction: (formData: FormData) => void;
  resending: boolean;
  removeAction: (formData: FormData) => void;
  removing: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <form action={roleUpdateAction} className="flex items-center gap-2">
        <input type="hidden" name="membershipId" value={member.membershipId} />
        <label className="sr-only" htmlFor={`role-${member.membershipId}`}>
          Rol
        </label>
        <select
          id={`role-${member.membershipId}`}
          name="roleId"
          defaultValue={member.roleId ?? ""}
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
      <UsersMembersPanelRowActionsExtra
        member={member}
        actorUserId={actorUserId}
        resendAction={resendAction}
        resending={resending}
        removeAction={removeAction}
        removing={removing}
      />
    </div>
  );
}
