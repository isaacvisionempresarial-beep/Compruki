import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenActiveThreadCrmInput = {
  crmFocusId: string | null;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
  crmQueueAdvanceRef: MutableRefObject<
    (state: InboxActionState, mode: "resolve" | "triage") => void
  >;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
  crmMetaAction: (formData: FormData) => void;
  crmStageAction: (formData: FormData) => void;
  resolveFollowAction: (formData: FormData) => void;
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  resolvingFollow: boolean;
};
