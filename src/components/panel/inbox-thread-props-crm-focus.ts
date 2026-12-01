import type { InboxThreadActionFn } from "@/components/panel/inbox-thread-shared";
import type { MutableRefObject } from "react";
import { type FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxThreadCrmFocusProps = {
  phoneKey: string;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmById: Record<string, PhoneFollowupChip>;
  crmStageAction: InboxThreadActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmNoteAction: InboxThreadActionFn;
  savingCrmNote: boolean;
  resolveFollowAction: InboxThreadActionFn;
  resolvingFollow: boolean;
  crmMetaAction: InboxThreadActionFn;
  savingCrmMeta: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  navIsCrm: boolean;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
  shownOrders: PhoneOrderChip[];
};