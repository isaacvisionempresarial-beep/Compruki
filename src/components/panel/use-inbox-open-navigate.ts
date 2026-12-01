"use client";

import type { Dispatch, SetStateAction } from "react";
import { isPressureFilter, type InboxFilterId as FilterId } from "@/lib/inbox-shared";

type RouterReplace = { replace: (href: string) => void };

/** Sync de filtro en la URL al cambiar cola CRM/presión. */
export function useInboxOpenNavigate({
  filter,
  setFilter,
  activeId,
  router,
}: {
  filter: FilterId;
  setFilter: Dispatch<SetStateAction<FilterId>>;
  activeId: string | null;
  router: RouterReplace;
}) {
  function navigateInboxFilter(nextFilter: FilterId) {
    setFilter(nextFilter);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (nextFilter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", nextFilter);
    if (activeId) url.searchParams.set("c", activeId);
    else url.searchParams.delete("c");
    url.searchParams.delete("phone");
    url.searchParams.delete("name");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next === current) return;
    // Presión WA: remount RSC para hidratar la cola; resto: solo URL.
    if (isPressureFilter(nextFilter) || isPressureFilter(filter)) {
      router.replace(next);
    } else {
      window.history.replaceState(null, "", next);
    }
  }

  return { navigateInboxFilter };
}