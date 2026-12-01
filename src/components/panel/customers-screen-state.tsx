"use client";

import { useState } from "react";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { type BoardFilter } from "@/components/panel/customers-screen-shared";
import { useCustomersBoardFilterUrl } from "@/components/panel/customers-screen-state-url";
import { useCustomersScreenStateMemos } from "@/components/panel/customers-screen-state-memos";
import type { UseCustomersScreenStateProps } from "@/components/panel/customers-screen-state-props";

export function useCustomersScreenState({
  openTasks,
  contacts,
  actorUserId,
  initialBoardFilter,
  boardBadges,
}: UseCustomersScreenStateProps) {
  const [boardFilter, setBoardFilter] = useState<BoardFilter>(initialBoardFilter);
  const today = new Date().toISOString().slice(0, 10);
  const panelQuery = usePanelQuery().trim().toLocaleLowerCase("es");
  const panelDigits = panelQuery.replace(/\D/g, "");

  useCustomersBoardFilterUrl(boardFilter);

  const { filteredTasks, visibleContacts, byStage, filterCounts } = useCustomersScreenStateMemos({
    openTasks,
    contacts,
    actorUserId,
    boardFilter,
    today,
    panelQuery,
    panelDigits,
    boardBadges,
  });

  return {
    boardFilter,
    setBoardFilter,
    filteredTasks,
    visibleContacts,
    byStage,
    filterCounts,
  };
}