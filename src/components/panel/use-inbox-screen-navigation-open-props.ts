import type { InboxArrivalNotice } from "@/components/panel/use-inbox-arrival";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { type InboxBundle, type InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenNavigationOpenInput = {
  router: AppRouterInstance;
  conversations: InboxConversation[];
  actorUserId: string;
  filter: FilterId;
  setFilter: Dispatch<SetStateAction<FilterId>>;
  navIsCrm: boolean;
  replyFilter: FilterId;
  navQueue: InboxConversation[];
  crmQueue: InboxConversation[];
  nextReply: InboxConversation | null | undefined;
  prevReply: InboxConversation | null | undefined;
  activeId: string | null;
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  setArrivalNotice: Dispatch<SetStateAction<InboxArrivalNotice | null>>;
  selectAction: (formData: FormData) => void;
  assignAction: (formData: FormData) => void;
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
};