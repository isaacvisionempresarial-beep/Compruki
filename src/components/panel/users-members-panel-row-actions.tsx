import { UsersMembersPanelRowActionsExtra } from "@/components/panel/users-members-panel-row-actions-extra";
import { UsersMembersPanelRowActionsRole } from "@/components/panel/users-members-panel-row-actions-role";
import type { UsersMembersPanelRowActionsProps } from "@/components/panel/users-members-panel-row-actions-props";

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
}: UsersMembersPanelRowActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <UsersMembersPanelRowActionsRole
        membershipId={member.membershipId}
        activeRoles={activeRoles}
        defaultRoleId={member.roleId ?? ""}
        roleUpdateAction={roleUpdateAction}
        updatingRole={updatingRole}
      />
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