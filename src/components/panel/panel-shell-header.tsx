"use client";

import { Icon } from "@/components/icons";
import { PanelShellHeaderAccount } from "@/components/panel/panel-shell-header-account";
import { PanelShellHeaderSearch } from "@/components/panel/panel-shell-header-search";
import type { PanelShellHeaderProps } from "@/components/panel/panel-shell-header-props";

export function PanelShellHeader({
  menuButtonRef,
  open,
  onOpenMenu,
  query,
  onQueryChange,
  storeName,
  initials,
  actorName,
  roleLabel,
}: PanelShellHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/95 px-4 py-2 backdrop-blur lg:px-8">
      <div className="flex items-center gap-2">
        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-line bg-card lg:hidden"
          aria-expanded={open}
          aria-controls="panel-menu-movil"
          onClick={onOpenMenu}
        >
          <Icon name="menu" className="h-5 w-5" />
          <span className="sr-only">Abrir menú</span>
        </button>
        <PanelShellHeaderSearch query={query} onQueryChange={onQueryChange} />
        <PanelShellHeaderAccount
          storeName={storeName}
          initials={initials}
          actorName={actorName}
          roleLabel={roleLabel}
        />
      </div>
    </header>
  );
}