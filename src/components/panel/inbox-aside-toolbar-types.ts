import {
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared";

export type InboxAsideToolbarProps = {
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
};
