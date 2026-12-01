import type { TeamMember } from "@/server/team";

export function UsersMembersPanelRowActionsExtra({
  member,
  actorUserId,
  resendAction,
  resending,
  removeAction,
  removing,
}: {
  member: TeamMember;
  actorUserId: string;
  resendAction: (formData: FormData) => void;
  resending: boolean;
  removeAction: (formData: FormData) => void;
  removing: boolean;
}) {
  return (
    <>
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
    </>
  );
}
