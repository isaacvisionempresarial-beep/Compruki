import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxCrmStripActiveToolbarNoteProps = {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  crmNoteAction: (payload: FormData) => void;
  savingCrmNote: boolean;
};