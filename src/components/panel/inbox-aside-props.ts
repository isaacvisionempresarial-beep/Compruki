import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxConversationAsideFilterProps } from "@/components/panel/inbox-aside-props-filters";

export type InboxConversationAsideProps = InboxConversationAsideFilterProps & {
  activeId: string | null; mobilePane: "list" | "thread";
  openAction: (payload: FormData) => void; opening: boolean;
  query: string; setQuery: (value: string) => void; panelQuery: string;
  visible: InboxConversation[]; conversations: InboxConversation[];
  crmById: Record<string, PhoneFollowupChip>;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
};
