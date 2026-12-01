import type { IconName } from "@/components/icons";
import { panelShellNavGroupDefs } from "@/components/panel/panel-shell-nav-data-groups";

export type PanelNavItem = {
  id: string;
  label: string;
  icon: IconName;
  href: string;
  requiresUsersManage?: boolean;
  badge?: number;
};

export type PanelNavGroup = {
  id: string;
  label: string;
  items: PanelNavItem[];
};

export function buildNavGroups(
  canManageUsers: boolean,
  inboxBadge: number,
  inboxHref: string,
  crmOverdue: number,
): PanelNavGroup[] {
  return panelShellNavGroupDefs(inboxBadge, inboxHref, crmOverdue)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !item.requiresUsersManage || canManageUsers),
    }))
    .filter((group) => group.items.length > 0);
}
