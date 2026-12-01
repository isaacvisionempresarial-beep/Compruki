"use client";

import { useEffect } from "react";
import type { BoardFilter } from "@/components/panel/customers-screen-shared";

export function useCustomersBoardFilterUrl(boardFilter: BoardFilter) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (boardFilter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", boardFilter);
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) window.history.replaceState(null, "", next);
  }, [boardFilter]);
}
