"use client";

import { useMemo, useState } from "react";
import { groupFollowupsByStage } from "@/lib/crm-pipeline";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { computeCrmBoardCounts, type BoardFilter } from "@/components/panel/customers-screen-shared";
import {
  filterCustomersBoardTasks,
  filterCustomersVisibleContacts,
} from "@/components/panel/customers-screen-state-filters";
import { useCustomersBoardFilterUrl } from "@/components/panel/customers-screen-state-url";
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

  const filteredTasks = useMemo(
    () =>
      filterCustomersBoardTasks({
        openTasks,
        boardFilter,
        actorUserId,
        today,
        panelQuery,
        panelDigits,
      }),
    [openTasks, boardFilter, actorUserId, today, panelQuery, panelDigits],
  );

  const visibleContacts = useMemo(
    () => filterCustomersVisibleContacts(contacts, panelQuery, panelDigits),
    [contacts, panelQuery, panelDigits],
  );

  const byStage = groupFollowupsByStage(filteredTasks);
  const filterCounts = useMemo(
    () => computeCrmBoardCounts(openTasks, actorUserId, today, boardBadges),
    [openTasks, actorUserId, today, boardBadges],
  );

  return {
    boardFilter,
    setBoardFilter,
    filteredTasks,
    visibleContacts,
    byStage,
    filterCounts,
  };
}
