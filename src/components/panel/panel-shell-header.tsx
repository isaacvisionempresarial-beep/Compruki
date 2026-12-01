"use client";

import type { RefObject } from "react";
import { Icon } from "@/components/icons";
import { PanelShellHeaderAccount } from "@/components/panel/panel-shell-header-account";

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
}: {
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  open: boolean;
  onOpenMenu: () => void;
  query: string;
  onQueryChange: (value: string) => void;
  storeName: string;
  initials: string;
  actorName: string;
  roleLabel: string;
}) {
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
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Buscar en el panel</span>
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Buscar pedido, SKU o producto"
            className="h-10 w-full rounded-[10px] border border-line bg-card pr-3 pl-9 text-sm text-ink placeholder:text-muted focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none"
          />
        </label>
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
