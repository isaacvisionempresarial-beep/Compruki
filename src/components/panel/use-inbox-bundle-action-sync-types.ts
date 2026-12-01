import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type UseInboxBundleActionSyncInput = {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  selectState: InboxActionState;
  sendState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  followState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
  renameState: InboxActionState;
  openState: InboxActionState;
  readState: InboxActionState;
};
