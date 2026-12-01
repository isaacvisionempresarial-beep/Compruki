"use client";

import { PanelShellHeaderAccount } from "@/components/panel/panel-shell-header-account";
import { PanelShellHeaderMenuButton } from "@/components/panel/panel-shell-header-menu-button";
import { PanelShellHeaderSearch } from "@/components/panel/panel-shell-header-search";
import type { PanelShellHeaderProps } from "@/components/panel/panel-shell-header-props";

export function PanelShellHeader({ menuButtonRef, open, onOpenMenu, query, onQueryChange, storeName, initials, actorName, roleLabel }: PanelShellHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/95 px-4 py-2 backdrop-blur lg:px-8">
      <div className="flex items-center gap-2">
        <PanelShellHeaderMenuButton menuButtonRef={menuButtonRef} open={open} onOpenMenu={onOpenMenu} />
        <PanelShellHeaderSearch query={query} onQueryChange={onQueryChange} />
        <PanelShellHeaderAccount storeName={storeName} initials={initials} actorName={actorName} roleLabel={roleLabel} />
      </div>
    </header>
  );
}
