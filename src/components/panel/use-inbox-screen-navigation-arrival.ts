"use client";

import { useInboxArrival } from "@/components/panel/use-inbox-arrival";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { MutableRefObject } from "react";

export type UseInboxScreenNavigationArrivalInput = {
  unreadTotal: number;
  conversations: InboxConversation[];
  openFromNoticeRef: MutableRefObject<(conversationId: string) => void>;
};

export function useInboxScreenNavigationArrival(input: UseInboxScreenNavigationArrivalInput) {
  return useInboxArrival({
    unreadTotal: input.unreadTotal,
    conversations: input.conversations,
    openFromNoticeRef: input.openFromNoticeRef,
  });
}