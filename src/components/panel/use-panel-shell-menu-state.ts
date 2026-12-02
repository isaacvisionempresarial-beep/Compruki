"use client";

import { useRef, useState } from "react";
import { usePanelShellMobileMenu, usePanelShellQuery } from "@/components/panel/use-panel-shell-effects";
import { useRouteFocus } from "@/lib/use-route-focus";

export function usePanelShellMenuState(pathname: string) {
  const [open, setOpen] = useState(false); const [query, setQuery] = useState("");
  const menuRef = useRef<HTMLDivElement>(null); const menuButtonRef = useRef<HTMLButtonElement>(null);
  useRouteFocus(); const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) { setMenuPath(pathname); setOpen(false); }
  usePanelShellQuery(pathname, setQuery); usePanelShellMobileMenu(open, menuRef, menuButtonRef, setOpen);
  return { open, setOpen, query, setQuery, menuRef, menuButtonRef };
}
