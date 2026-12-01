"use client";

import { useMemo, useState } from "react";
import type { CrmContact } from "@/lib/crm-contacts";
import { groupFollowupsByStage } from "@/lib/crm-pipeline";
import { usePanelQuery } from "@/components/panel/panel-shell";
import {
  computeCrmBoardCounts,
  type BoardFilter,
} from "@/components/panel/customers-screen-shared";
import {
  filterCustomersBoardTasks,
  filterCustomersVisibleContacts,
} from "@/components/panel/customers-screen-state-filters";
import { useCustomersBoardFilterUrl } from "@/components/panel/customers-screen-state-url";
import type { FollowupTask } from "@/server/followups";

export function useCustomersScreenState({
  openTasks,
  contacts,
  actorUserId,
  initialBoardFilter,
  boardBadges,
}: {
  openTasks: FollowupTask[];
  contacts: CrmContact[];
  actorUserId: string;
  initialBoardFilter: BoardFilter;
  boardBadges: {
    all: number;
    mine: number;
    overdue: number;
    today: number;
    high: number;
  } | null;
}) {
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
