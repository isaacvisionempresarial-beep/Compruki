"use client";

import { useInboxBundleSync } from "@/components/panel/use-inbox-bundle-sync";
import { useInboxScreenSessionBundleState } from "@/components/panel/use-inbox-screen-session-bundle-state";
import type { UseInboxScreenSessionBundleInput } from "@/components/panel/use-inbox-screen-session-bundle-types";
import { inboxScreenSessionBundleSyncArgs } from "@/components/panel/use-inbox-screen-session-bundle-sync-args";

export type { UseInboxScreenSessionBundleInput } from "@/components/panel/use-inbox-screen-session-bundle-types";

export function useInboxScreenSessionBundle(input: UseInboxScreenSessionBundleInput) {
  const state = useInboxScreenSessionBundleState({
    initialConversations: input.initialConversations, initialActiveId: input.initialActiveId, initialMessages: input.initialMessages, initialActiveOrders: input.initialActiveOrders ?? [], initialActiveOrderExtra: input.initialActiveOrderExtra ?? 0,
    initialActiveFollowup: input.initialActiveFollowup ?? null, initialActiveFollowups: input.initialActiveFollowups ?? [], initialCrmById: input.initialCrmById ?? {} });
  useInboxBundleSync(inboxScreenSessionBundleSyncArgs(input, state));
  return { ...state, conversations: state.bundle.conversations, activeId: state.bundle.activeId, messages: state.bundle.messages, crmById: state.bundle.crmById };
}
