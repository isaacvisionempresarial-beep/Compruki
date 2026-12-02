import { type InboxFilterId, type InboxStageFilter } from "@/lib/inbox-shared";

export type InboxConversationAsideFilterProps = {
  filter: InboxFilterId; navigateInboxFilter: (next: InboxFilterId) => void; filterCounts: Record<InboxFilterId, number>;
  stageFilter: InboxStageFilter; setStageFilter: (value: InboxStageFilter) => void;
  unreadTotal: number; readAction: (payload: FormData) => void; markingRead: boolean;
};
