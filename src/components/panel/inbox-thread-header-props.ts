import type { InboxThreadActionFn } from "@/components/panel/inbox-thread-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

export type InboxThreadHeaderProps = {
  active: InboxConversation;
  setMobilePane: (pane: "list" | "thread") => void;
  renameAction: InboxThreadActionFn;
  renaming: boolean;
  copyActivePhone: () => void | Promise<void>;
  phoneCopied: boolean;
  assignAction: InboxThreadActionFn;
  assigning: boolean;
  assigneeName: (userId: string) => string;
  activeFollowup: PhoneFollowupChip | null;
  assignees: InboxAssignee[];
  actorUserId: string;
  takeOverAction: InboxThreadActionFn;
  takingOver: boolean;
  filter: InboxFilterId;
  stageAction: InboxThreadActionFn;
  staging: boolean;
  followAction: InboxThreadActionFn;
  following: boolean;
  crmById: Record<string, PhoneFollowupChip>;
  phoneKey: string;
};
