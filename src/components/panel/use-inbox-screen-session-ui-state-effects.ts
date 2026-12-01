"use client";

import { useEffect } from "react";
import { type InboxFilterId as FilterId } from "@/lib/inbox-shared";

export function useInboxScreenSessionUiStateQueryEffects(
  panelQuery: string,
  setQuery: (value: string) => void,
  initialFilter: FilterId,
  setFilter: (value: FilterId) => void,
) {
  useEffect(() => {
    setQuery(panelQuery);
  }, [panelQuery, setQuery]);
  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter, setFilter]);
}