"use client";

import { Icon } from "@/components/icons";
import type { PanelShellHeaderProps } from "@/components/panel/panel-shell-header-props";

export function PanelShellHeaderMenuButton({ menuButtonRef, open, onOpenMenu }: Pick<PanelShellHeaderProps, "menuButtonRef" | "open" | "onOpenMenu">) {
  return (
    <button
      ref={menuButtonRef} type="button" aria-expanded={open} aria-controls="panel-menu-movil" onClick={onOpenMenu}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-line bg-card lg:hidden"
    >
      <Icon name="menu" className="h-5 w-5" />
      <span className="sr-only">Abrir menú</span>
    </button>
  );
}
