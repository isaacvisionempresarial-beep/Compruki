import type { TeamMember } from "@/server/team";

export function UsersMembersPanelRowActionsResend({
  member,
  resendAction,
  resending,
}: {
  member: TeamMember;
  resendAction: (formData: FormData) => void;
  resending: boolean;
}) {
  if (member.inviteStatus !== "pending" && member.email) return null;
  return (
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
  );
}
