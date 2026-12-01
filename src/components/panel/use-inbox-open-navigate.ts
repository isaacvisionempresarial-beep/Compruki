"use client";

import type { Dispatch, SetStateAction } from "react";
import { isPressureFilter, type InboxFilterId as FilterId } from "@/lib/inbox-shared";
import { inboxFilterHrefs } from "@/components/panel/inbox-filter-hrefs";

type RouterReplace = { replace: (href: string) => void };

/** Sync de filtro en la URL al cambiar cola CRM/presión. */
export function useInboxOpenNavigate({ filter, setFilter, activeId, router }: { filter: FilterId; setFilter: Dispatch<SetStateAction<FilterId>>; activeId: string | null; router: RouterReplace }) {
  function navigateInboxFilter(nextFilter: FilterId) {
    setFilter(nextFilter);
    if (typeof window === "undefined") return;
    const { next, current } = inboxFilterHrefs(nextFilter, activeId);
    if (next === current) return;
    // Presión WA: remount RSC para hidratar la cola; resto: solo URL.
    if (isPressureFilter(nextFilter) || isPressureFilter(filter)) router.replace(next);
    else window.history.replaceState(null, "", next);
  }
  return { navigateInboxFilter };
}
