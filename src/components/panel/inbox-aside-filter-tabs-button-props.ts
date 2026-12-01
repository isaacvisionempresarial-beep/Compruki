import type { InboxFilterId } from "@/lib/inbox-shared";

export type InboxAsideFilterTabButtonProps = {
  id: InboxFilterId;
  label: string;
  title: string;
  filter: InboxFilterId;
  count: number;
  navigateInboxFilter: (next: InboxFilterId) => void;
};