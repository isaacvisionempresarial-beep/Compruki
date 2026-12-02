"use client";

import { useEffect } from "react";
import { bundleFromAction } from "@/lib/inbox-shared";
import type { UseInboxBundleActionSyncCrmProps } from "@/components/panel/use-inbox-bundle-action-sync-crm-props";

export function useInboxBundleActionSyncCrmStage({ setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef, crmStageState }: UseInboxBundleActionSyncCrmProps) {
  useEffect(() => {
    if (!crmStageState.activeId && !crmStageState.ok && !crmStageState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmStageState, "keep"));
    if (crmStageState.ok && crmTriageAdvanceIntentRef.current) { crmTriageAdvanceIntentRef.current = false; crmQueueAdvanceRef.current(crmStageState, "triage"); }
    else if (crmStageState.ok || crmStageState.error) crmTriageAdvanceIntentRef.current = false;
  }, [crmStageState, setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef]);
}
