import type { MutableRefObject } from "react";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export type InboxCrmStripActiveMetaProps = {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmMetaAction: ActionFn;
  savingCrmMeta: boolean;
  assignees: InboxAssignee[];
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
};
