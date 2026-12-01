import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";

export type InboxCrmQueueAdvanceDeps = {
  filter: FilterId;
  actorUserId: string;
  setCrmFocusId: (id: string) => void;
  setQueueNotice: (message: string | null) => void;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
};