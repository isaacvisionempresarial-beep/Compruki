"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import { bundleFromAction, type InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export function useInboxBundleActionKeepEffect(
  state: InboxActionState,
  setBundle: Dispatch<SetStateAction<InboxBundle>>,
) {
  useEffect(() => {
    if (!state.activeId && !state.ok && !state.error) return;
    setBundle((prev) => bundleFromAction(prev, state, "keep"));
  }, [state, setBundle]);
}

export function useInboxBundleActionAlwaysEffect(
  state: InboxActionState,
  setBundle: Dispatch<SetStateAction<InboxBundle>>,
) {
  useEffect(() => {
    if (!state.activeId && !state.conversations.length) return;
    setBundle((prev) => bundleFromAction(prev, state, "always"));
  }, [state, setBundle]);
}
