import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";

export type FormAction = (payload: FormData) => void;

export type CreateInboxCrmMutationsInput = {
  activeId: string | null;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[];
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  followAction: FormAction;
  crmMetaAction: FormAction;
  crmStageAction: FormAction;
  crmTriageAdvanceIntentRef: { current: boolean };
};
