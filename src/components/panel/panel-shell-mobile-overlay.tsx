"use client";

import type { RefObject } from "react";
import { PanelShellSidebar, type PanelNavGroup } from "@/components/panel/panel-shell-nav";

export function PanelShellMobileOverlay({
  open,
  menuRef,
  storeName,
  groups,
  onCloseMenu,
}: {
  open: boolean;
  menuRef: RefObject<HTMLDivElement | null>;
  storeName: string;
  groups: PanelNavGroup[];
  onCloseMenu: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <button type="button" className="absolute inset-0 bg-primary-dark/50" aria-label="Cerrar menú" onClick={onCloseMenu} />
      <div
        ref={menuRef}
        id="panel-menu-movil"
        className="absolute inset-y-0 left-0 w-[min(100%,260px)]"
        role="dialog"
        aria-modal="true"
        aria-label="Menú del panel"
      >
        <PanelShellSidebar storeName={storeName} groups={groups} onCloseMenu={onCloseMenu} showClose />
      </div>
    </div>
  );
}