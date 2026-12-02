"use client";

import { useEffect } from "react";
import { bundleFromAction } from "@/lib/inbox-shared";
import type { UseInboxBundleActionSyncCrmProps } from "@/components/panel/use-inbox-bundle-action-sync-crm-props";

export function useInboxBundleActionSyncCrmResolve({ setBundle, crmQueueAdvanceRef, followState, resolveFollowState }: UseInboxBundleActionSyncCrmProps) {
  useEffect(() => { if (followState.activeId || followState.ok || followState.error) setBundle((prev) => bundleFromAction(prev, followState, "keep")); }, [followState, setBundle]);

  useEffect(() => {
    if (!resolveFollowState.activeId && !resolveFollowState.ok && !resolveFollowState.error) return;
    setBundle((prev) => bundleFromAction(prev, resolveFollowState, "keep")); if (resolveFollowState.ok) crmQueueAdvanceRef.current(resolveFollowState, "resolve");
  }, [resolveFollowState, setBundle, crmQueueAdvanceRef]);
}
