"use client";

import { PanelMenuLink } from "@/components/panel/panel-shell-menu-link";

export function PanelShellSidebarFooter({
  storeName,
  onCloseMenu,
}: {
  storeName: string;
  onCloseMenu?: () => void;
}) {
  return (
    <div className="shrink-0 border-t border-white/10 px-3 py-2">
      <p className="inline-flex max-w-full items-center gap-1.5 text-[10px] font-bold tracking-[0.06em] text-muted uppercase">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-muted" aria-hidden="true" />
        <span className="truncate">Dropi en pausa</span>
      </p>
      <div className="mt-1.5 flex items-center gap-2">
        <p className="min-w-0 flex-1 truncate text-xs font-semibold leading-4">{storeName}</p>
        <PanelMenuLink
          href="/tienda"
          className="inline-flex h-7 shrink-0 items-center rounded-[8px] border border-white/15 bg-white/5 px-2 text-[11px] font-semibold text-on-dark hover:bg-white/10"
          onCloseMenu={onCloseMenu}
        >
          Abrir tienda
        </PanelMenuLink>
      </div>
    </div>
  );
}
