import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { type InboxFilterId, type InboxStageFilter } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxConversationAsideProps = {
  activeId: string | null;
  mobilePane: "list" | "thread";
  openAction: (payload: FormData) => void;
  opening: boolean;
  query: string;
  setQuery: (value: string) => void;
  panelQuery: string;
  filter: InboxFilterId;
  navigateInboxFilter: (next: InboxFilterId) => void;
  filterCounts: Record<InboxFilterId, number>;
  stageFilter: InboxStageFilter;
  setStageFilter: (value: InboxStageFilter) => void;
  unreadTotal: number;
  readAction: (payload: FormData) => void;
  markingRead: boolean;
  visible: InboxConversation[];
  conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
};
