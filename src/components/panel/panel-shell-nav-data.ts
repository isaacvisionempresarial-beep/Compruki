import type { PanelPermissions } from "@/lib/panel-permissions";
import { panelShellNavGroupDefs } from "@/components/panel/panel-shell-nav-data-groups";
import type { PanelNavGroup, PanelNavItem } from "@/components/panel/panel-shell-nav-data-groups-ops-types";

export type { PanelNavGroup, PanelNavItem };

export function buildNavGroups(
  permissions: PanelPermissions,
  inboxBadge: number,
  inboxHref: string,
  crmOverdue: number,
): PanelNavGroup[] {
  return panelShellNavGroupDefs(inboxBadge, inboxHref, crmOverdue)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !item.menuPermission || permissions[item.menuPermission]),
    }))
    .filter((group) => group.items.length > 0);
}