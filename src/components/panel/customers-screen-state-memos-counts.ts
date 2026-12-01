"use client";

import { useMemo } from "react";
import { computeCrmBoardCounts } from "@/components/panel/customers-screen-shared";
import type { UseCustomersScreenStateProps } from "@/components/panel/customers-screen-state-props";

export function useCustomersScreenStateFilterCounts(
  openTasks: UseCustomersScreenStateProps["openTasks"],
  actorUserId: string,
  today: string,
  boardBadges: UseCustomersScreenStateProps["boardBadges"],
) {
  return useMemo(
    () => computeCrmBoardCounts(openTasks, actorUserId, today, boardBadges),
    [openTasks, actorUserId, today, boardBadges],
  );
}