import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import {
  type InboxBundle,
  type InboxFilterId as FilterId,
  type InboxStageFilter as StageFilter,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import {
  type InboxFilterBadgeCounts,
  type InboxAssignee,
  type InboxActionState,
} from "@/server/whatsapp-inbox-actions";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenNavigationInput = {
  conversations: InboxConversation[];
  activeId: string | null;
  actorUserId: string;
  crmById: Record<string, PhoneFollowupChip>;
  filterBadges?: InboxFilterBadgeCounts | null;
  filter: FilterId;
  setFilter: Dispatch<SetStateAction<FilterId>>;
  stageFilter: StageFilter;
  setStageFilter: Dispatch<SetStateAction<StageFilter>>;
  query: string;
  panelQuery: string;
  assignees: InboxAssignee[];
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  selectAction: (formData: FormData) => void;
  assignAction: (formData: FormData) => void;
  sendState: InboxActionState;
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
};
