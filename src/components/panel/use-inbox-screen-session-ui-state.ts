"use client";

import { useState } from "react";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { type InboxFilterId as FilterId, type InboxStageFilter as StageFilter } from "@/lib/inbox-shared";
import type { UseInboxScreenSessionUiStateInput } from "@/components/panel/use-inbox-screen-session-ui-state-props";
import { useInboxScreenSessionUiStateQueryEffects } from "@/components/panel/use-inbox-screen-session-ui-state-effects";
import { useInboxScreenSessionTransientState } from "@/components/panel/use-inbox-screen-session-ui-state-transient";

export type { UseInboxScreenSessionUiStateInput } from "@/components/panel/use-inbox-screen-session-ui-state-props";

export function useInboxScreenSessionUiState({ initialActiveId, initialFilter = "all" }: UseInboxScreenSessionUiStateInput) {
  const [filter, setFilter] = useState<FilterId>(initialFilter); const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const panelQuery = usePanelQuery();
  const [query, setQuery] = useState("");
  useInboxScreenSessionUiStateQueryEffects(panelQuery, setQuery, initialFilter, setFilter);
  const transient = useInboxScreenSessionTransientState(initialActiveId);

  return { filter, setFilter, stageFilter, setStageFilter, panelQuery, query, setQuery, ...transient };
}
