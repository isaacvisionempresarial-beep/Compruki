"use client";

import { useInboxActions } from "@/components/panel/use-inbox-actions";
import { pickInboxScreenSessionActions } from "@/components/panel/use-inbox-screen-session-actions-pick";

export function useInboxScreenSessionActions() {
  return pickInboxScreenSessionActions(useInboxActions());
}

export type InboxScreenSessionActions = ReturnType<typeof useInboxScreenSessionActions>;
