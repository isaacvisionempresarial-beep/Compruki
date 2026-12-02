"use client";

import { pickInboxActiveThreadPassthrough } from "@/components/panel/use-inbox-screen-active-thread-passthrough";
import { useInboxScreenActiveContext } from "@/components/panel/use-inbox-screen-active-context";
import { useInboxScreenActiveThreadRest } from "@/components/panel/use-inbox-screen-active-thread-rest";
import type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";

export type { UseInboxScreenActiveThreadInput } from "@/components/panel/use-inbox-screen-active-thread-types";

export function useInboxScreenActiveThread(input: UseInboxScreenActiveThreadInput) {
  const context = useInboxScreenActiveContext({ conversations: input.conversations, activeId: input.activeId, bundle: input.bundle, crmFocusId: input.crmFocusId, setCrmFocusId: input.setCrmFocusId });
  return { ...context, ...useInboxScreenActiveThreadRest(input, context), ...pickInboxActiveThreadPassthrough(input) };
}
