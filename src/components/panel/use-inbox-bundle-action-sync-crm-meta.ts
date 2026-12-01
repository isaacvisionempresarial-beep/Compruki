"use client";

import { useEffect, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import { bundleFromAction, type InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export function useInboxBundleActionSyncCrmMeta({
  setBundle,
  crmQueueAdvanceRef,
  crmTriageAdvanceIntentRef,
  crmMetaState,
  crmNoteState,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
}) {
  useEffect(() => {
    if (!crmMetaState.activeId && !crmMetaState.ok && !crmMetaState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmMetaState, "keep"));
    if (crmMetaState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmMetaState, "triage");
    } else if (crmMetaState.ok || crmMetaState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmMetaState, setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef]);

  useEffect(() => {
    if (!crmNoteState.activeId && !crmNoteState.ok && !crmNoteState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmNoteState, "keep"));
  }, [crmNoteState, setBundle]);
}
