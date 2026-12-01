"use client";

import { useMemo } from "react";
import { groupFollowupsByStage } from "@/lib/crm-pipeline";
import { type BoardFilter } from "@/components/panel/customers-screen-shared";
import {
  filterCustomersBoardTasks,
  filterCustomersVisibleContacts,
} from "@/components/panel/customers-screen-state-filters";
import { useCustomersScreenStateFilterCounts } from "@/components/panel/customers-screen-state-memos-counts";
import type { UseCustomersScreenStateProps } from "@/components/panel/customers-screen-state-props";

export function useCustomersScreenStateMemos({
  openTasks,
  contacts,
  actorUserId,
  boardFilter,
  today,
  panelQuery,
  panelDigits,
  boardBadges,
}: {
  openTasks: UseCustomersScreenStateProps["openTasks"];
  contacts: UseCustomersScreenStateProps["contacts"];
  actorUserId: string;
  boardFilter: BoardFilter;
  today: string;
  panelQuery: string;
  panelDigits: string;
  boardBadges: UseCustomersScreenStateProps["boardBadges"];
}) {
  const filteredTasks = useMemo(
    () =>
      filterCustomersBoardTasks({ openTasks, boardFilter, actorUserId, today, panelQuery, panelDigits }),
    [openTasks, boardFilter, actorUserId, today, panelQuery, panelDigits],
  );

  const visibleContacts = useMemo(
    () => filterCustomersVisibleContacts(contacts, panelQuery, panelDigits),
    [contacts, panelQuery, panelDigits],
  );

  const byStage = groupFollowupsByStage(filteredTasks);
  const filterCounts = useCustomersScreenStateFilterCounts(openTasks, actorUserId, today, boardBadges);

  return { filteredTasks, visibleContacts, byStage, filterCounts };
}