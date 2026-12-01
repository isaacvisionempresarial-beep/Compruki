import type { MutableRefObject } from "react";
import type { FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export type InboxCrmStripActiveProps = {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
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
  assignees: InboxAssignee[];
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
};
