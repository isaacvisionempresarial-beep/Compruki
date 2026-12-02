"use client";

import { useInboxScreenNavigationArrival } from "@/components/panel/use-inbox-screen-navigation-arrival";
import { useInboxScreenNavigationOpen } from "@/components/panel/use-inbox-screen-navigation-open";
import type { UseInboxScreenNavigationOpenArrivalInput } from "@/components/panel/use-inbox-screen-navigation-open-arrival-input";

export type { UseInboxScreenNavigationOpenArrivalInput } from "@/components/panel/use-inbox-screen-navigation-open-arrival-input";

export function useInboxScreenNavigationOpenArrival(input: UseInboxScreenNavigationOpenArrivalInput) {
  const arrival = useInboxScreenNavigationArrival({ unreadTotal: input.unreadTotal, conversations: input.conversations, openFromNoticeRef: input.openFromNoticeRef });

  const open = useInboxScreenNavigationOpen({ ...input, setArrivalNotice: arrival.setArrivalNotice });

  return { ...arrival, ...open }; }
