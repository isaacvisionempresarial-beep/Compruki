"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { Icon } from "@/components/icons";
import { PanelMenuLink } from "@/components/panel/panel-shell-menu-link";
import { PanelShellSidebarFooter } from "@/components/panel/panel-shell-sidebar-footer";
import { PanelShellSidebarNav } from "@/components/panel/panel-shell-sidebar-nav";
import type { PanelNavGroup } from "@/components/panel/panel-shell-nav-data";

export function PanelShellSidebar({
  storeName,
  groups,
  onCloseMenu,
  showClose = false,
}: {
  storeName: string;
  groups: PanelNavGroup[];
  onCloseMenu?: () => void;
  showClose?: boolean;
}) {
  return (
    <div className="flex h-dvh flex-col bg-primary-dark text-on-dark">
      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3">
        <PanelMenuLink href="/panel" className="rounded-[10px]" onCloseMenu={onCloseMenu}>
          <BrandLogo onDark className="h-8 max-w-[11rem]" />
        </PanelMenuLink>
        {showClose ? (
          <button
            type="button"
            data-close
            className="grid h-10 w-10 place-items-center rounded-[10px] hover:bg-white/10"
            aria-label="Cerrar menú"
            onClick={onCloseMenu}
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      <PanelShellSidebarNav groups={groups} onCloseMenu={onCloseMenu} />
      <PanelShellSidebarFooter storeName={storeName} onCloseMenu={onCloseMenu} />
    </div>
  );
}
