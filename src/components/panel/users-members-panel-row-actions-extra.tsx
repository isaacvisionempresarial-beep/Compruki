import { UsersMembersPanelRowActionsPassword } from "@/components/panel/users-members-panel-row-actions-extra-password";
import { UsersMembersPanelRowActionsResend } from "@/components/panel/users-members-panel-row-actions-extra-resend";
import type { TeamMember } from "@/server/team";

export function UsersMembersPanelRowActionsExtra({
  member,
  actorUserId,
  resendAction,
  resending,
  passwordAction,
  savingPassword,
  removeAction,
  removing,
}: {
  member: TeamMember;
  actorUserId: string;
  resendAction: (formData: FormData) => void;
  resending: boolean;
  passwordAction: (formData: FormData) => void;
  savingPassword: boolean;
  removeAction: (formData: FormData) => void;
  removing: boolean;
}) {
  return (
    <>
      <UsersMembersPanelRowActionsPassword member={member} passwordAction={passwordAction} savingPassword={savingPassword} />
      <UsersMembersPanelRowActionsResend member={member} resendAction={resendAction} resending={resending} />
      {member.userId !== actorUserId ? (
        <form action={removeAction}>
          <input type="hidden" name="membershipId" value={member.membershipId} />
          <button type="submit" disabled={removing} className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold text-danger hover:bg-danger-tint disabled:opacity-50">
            Quitar
          </button>
        </form>
      ) : null}
    </>
  );
}