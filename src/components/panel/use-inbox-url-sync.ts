"use client";

import { useEffect } from "react";
import { type InboxFilterId as FilterId } from "@/lib/inbox-shared";

/** Sincroniza `f` y `c` en la URL sin recargar (deep-links de entrada limpios). */
export function useInboxUrlSync(activeId: string | null, filter: FilterId) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (filter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", filter);
    if (activeId) url.searchParams.set("c", activeId);
    else url.searchParams.delete("c");
  // phone/name solo sirven para deep-link de entrada.
    url.searchParams.delete("phone");
    url.searchParams.delete("name");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) window.history.replaceState(null, "", next);
  }, [activeId, filter]);
}