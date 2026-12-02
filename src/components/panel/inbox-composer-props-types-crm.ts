import type { InboxComposerPropsCrmActions } from "@/components/panel/inbox-composer-props-types-crm-actions";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxComposerPropsCrm = InboxComposerPropsCrmActions & {
  movingCrmStage: boolean;
  savingCrmMeta: boolean;
  navIsCrm: boolean;
  filter: InboxFilterId;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
};
