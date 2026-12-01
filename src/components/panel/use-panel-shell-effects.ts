"use client";

import { useEffect } from "react";

export { usePanelShellMobileMenu } from "@/components/panel/use-panel-shell-mobile-menu";

export function usePanelShellQuery(pathname: string, setQuery: (value: string) => void) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const q = new URLSearchParams(window.location.search).get("q");
    setQuery(q?.trim() || "");
  }, [pathname, setQuery]);
}