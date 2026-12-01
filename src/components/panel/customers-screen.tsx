"use client";

import type { CustomersScreenProps } from "@/components/panel/customers-screen-props";
import { CustomersScreenView } from "@/components/panel/customers-screen-view";
import { useCustomersScreenState } from "@/components/panel/customers-screen-state";

export type { CrmAssignee } from "@/components/panel/customers-screen-shared";

export function CustomersScreen(props: CustomersScreenProps) {
  const state = useCustomersScreenState({
    openTasks: props.openTasks,
    contacts: props.contacts,
    actorUserId: props.actorUserId ?? "",
    initialBoardFilter: props.initialBoardFilter ?? "all",
    boardBadges: props.boardBadges ?? null,
  });
  return <CustomersScreenView props={props} state={state} />;
}
