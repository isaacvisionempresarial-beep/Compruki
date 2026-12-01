import { type InboxFilterId as FilterId } from "@/lib/inbox-shared";

export type UseInboxScreenSessionUiStateInput = {
  initialActiveId: string | null;
  initialFilter?: FilterId;
};