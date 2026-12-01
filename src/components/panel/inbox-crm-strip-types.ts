import type { MutableRefObject } from "react";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export type InboxCrmStripProps = {
  active: InboxConversation | null;
  contextReady: boolean;
  activeFollowup: PhoneFollowupChip | null;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmById: Record<string, PhoneFollowupChip>;
  crmStageAction: ActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmNoteAction: ActionFn;
  savingCrmNote: boolean;
  resolveFollowAction: ActionFn;
  resolvingFollow: boolean;
  crmMetaAction: ActionFn;
  savingCrmMeta: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  assignees: InboxAssignee[];
  actorUserId: string;
  assigneeName: (userId: string) => string;
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
};
