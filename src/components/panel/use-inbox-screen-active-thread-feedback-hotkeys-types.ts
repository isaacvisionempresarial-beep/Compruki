import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import type { Dispatch, SetStateAction } from "react";

export type UseInboxScreenActiveThreadFeedbackHotkeysInput = {
  bootError: string | null;
  sendState: InboxActionState; draftState: InboxActionState; resolveFollowState: InboxActionState;
  crmStageState: InboxActionState; crmMetaState: InboxActionState; crmNoteState: InboxActionState;
  openState: InboxActionState; stageState: InboxActionState; assignState: InboxActionState;
  takeOverState: InboxActionState; renameState: InboxActionState; followState: InboxActionState;
  readState: InboxActionState; selectState: InboxActionState;
  threadQuery: string;
  setThreadQuery: Dispatch<SetStateAction<string>>;
  arrivalNotice: InboxArrivalNotice | null;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  resolvingFollow: boolean;
  resolveFollowAction: (formData: FormData) => void;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  advanceActiveCrmStage: () => void; markActiveCrmHigh: () => void;
  snoozeActiveCrm: (duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  nextReply: InboxConversation | null | undefined;
  prevReply: InboxConversation | null | undefined;
  openNextReply: () => void; openPrevReply: () => void;
};
