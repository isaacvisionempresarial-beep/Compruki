"use client";

import { useEffect, useMemo, useState } from "react";
import { phonesMatchLast10, type CrmContact } from "@/lib/crm-contacts";
import { groupFollowupsByStage } from "@/lib/crm-pipeline";
import { usePanelQuery } from "@/components/panel/panel-shell";
import {
  computeCrmBoardCounts,
  type BoardFilter,
} from "@/components/panel/customers-screen-shared";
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

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (boardFilter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", boardFilter);
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) window.history.replaceState(null, "", next);
  }, [boardFilter]);

  const matchesPanelQuery = (phone: string, name: string) => {
    if (!panelQuery) return true;
    const hay = `${name} ${phone}`.toLocaleLowerCase("es");
    if (hay.includes(panelQuery)) return true;
    if (phonesMatchLast10(phone, panelQuery)) return true;
    if (panelDigits && phone.replace(/\D/g, "").includes(panelDigits)) return true;
    return false;
  };

  const filteredTasks = useMemo(() => {
    let list = openTasks;
    if (boardFilter === "mine") {
      list = list.filter((task) => task.assignedTo && task.assignedTo === actorUserId);
    } else if (boardFilter === "overdue") {
      list = list.filter((task) => task.dueAt && task.dueAt.slice(0, 10) < today);
    } else if (boardFilter === "today") {
      list = list.filter((task) => task.dueAt && task.dueAt.slice(0, 10) === today);
    } else if (boardFilter === "high") {
      list = list.filter((task) => task.priority === "high");
    }
    if (panelQuery) {
      list = list.filter((task) => matchesPanelQuery(task.phone, task.customerName));
    }
    return list;
  }, [openTasks, boardFilter, actorUserId, today, panelQuery, panelDigits]);

  const visibleContacts = useMemo(() => {
    if (!panelQuery) return contacts;
    return contacts.filter((contact) => matchesPanelQuery(contact.phone, contact.customerName));
  }, [contacts, panelQuery, panelDigits]);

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