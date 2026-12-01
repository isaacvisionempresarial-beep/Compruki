import type { TeamMember, TeamRole } from "@/server/team";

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
      {member.inviteStatus === "pending" || !member.email ? (
        <form action={resendAction}>
          <input type="hidden" name="membershipId" value={member.membershipId} />
          <button
            type="submit"
            disabled={resending}
            className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold hover:bg-subtle disabled:opacity-50"
          >
            Reenviar
          </button>
        </form>
      ) : null}
      {member.userId !== actorUserId ? (
        <form action={removeAction}>
          <input type="hidden" name="membershipId" value={member.membershipId} />
          <button
            type="submit"
            disabled={removing}
            className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold text-danger hover:bg-danger-tint disabled:opacity-50"
          >
            Quitar
          </button>
        </form>
      ) : null}
    </div>
  );
}
