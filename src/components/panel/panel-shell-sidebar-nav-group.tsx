"use client";

import { PanelShellSidebarNavGroupItem } from "@/components/panel/panel-shell-sidebar-nav-group-item";
import type { PanelShellSidebarNavGroupProps } from "@/components/panel/panel-shell-sidebar-nav-group-props";

export function PanelShellSidebarNavGroup({ group, pathname, onCloseMenu }: PanelShellSidebarNavGroupProps) {
  return (
    <div key={group.id} className="mt-2.5 first:mt-0">
      <p className="px-3 pb-0.5 text-[10px] font-bold tracking-[0.08em] text-on-dark-muted uppercase">{group.label}</p>
      <ul className="space-y-0.5">
        {group.items.map((item) => (
          <PanelShellSidebarNavGroupItem key={item.id} item={item} pathname={pathname} onCloseMenu={onCloseMenu} />
        ))}
      </ul>
    </div>
  );
}