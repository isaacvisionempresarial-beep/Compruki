"use client";

import { useEffect, type RefObject } from "react";
import { trapPanelShellMenuTab } from "@/components/panel/use-panel-shell-mobile-menu-trap";

export function usePanelShellMobileMenu(
  open: boolean, menuRef: RefObject<HTMLDivElement | null>,
  menuButtonRef: RefObject<HTMLButtonElement | null>, setOpen: (value: boolean) => void,
) {
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const menuButton = menuButtonRef;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu?.querySelector<HTMLElement>("[data-close]")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") return setOpen(false);
      if (event.key !== "Tab" || !menu) return;
      trapPanelShellMenuTab(event, menu);
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      (previouslyFocused ?? menuButton.current)?.focus();
    };
  }, [open, menuRef, menuButtonRef, setOpen]);
}
