import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type UseInboxBundleActionSyncCrmProps = {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  followState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
};