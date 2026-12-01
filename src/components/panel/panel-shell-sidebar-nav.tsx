"use client";

import { usePathname } from "next/navigation";
import { PanelShellSidebarNavGroup } from "@/components/panel/panel-shell-sidebar-nav-group";
import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data";

export function PanelShellSidebarNav({
  groups,
  onCloseMenu,
}: {
  groups: PanelNavGroup[];
  onCloseMenu?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Secciones del panel"
      className="panel-sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-2"
    >
      {groups.map((group) => (
        <PanelShellSidebarNavGroup
          key={group.id}
          group={group}
          pathname={pathname}
          onCloseMenu={onCloseMenu}
        />
      ))}
    </nav>
  );
}