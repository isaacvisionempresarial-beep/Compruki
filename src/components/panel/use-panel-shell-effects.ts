"use client";

import { useEffect, type RefObject } from "react";

export function usePanelShellQuery(pathname: string, setQuery: (value: string) => void) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search).get("q");
    setQuery(q?.trim() || "");
  }, [pathname, setQuery]);
}

export function usePanelShellMobileMenu(
  open: boolean,
  menuRef: RefObject<HTMLDivElement | null>,
  menuButtonRef: RefObject<HTMLButtonElement | null>,
  setOpen: (value: boolean) => void,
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
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const items = Array.from(
        menu.querySelectorAll<HTMLElement>("button, a, input, select, textarea, [tabindex]:not([tabindex='-1'])"),
      ).filter((item) => !item.hasAttribute("disabled"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      (previouslyFocused ?? menuButton.current)?.focus();
    };
  }, [open, menuRef, menuButtonRef, setOpen]);
}