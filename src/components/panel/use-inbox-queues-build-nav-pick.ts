"use client";

import { useMemo } from "react";
import { pickAdjacentInQueue } from "@/lib/inbox-queues";
import { useInboxQueuesNavQueue } from "@/components/panel/use-inbox-queues-build-nav-pick-queue";
import type { UseInboxQueuesBuildNavPickProps } from "@/components/panel/use-inbox-queues-build-nav-pick-props";

export function useInboxQueuesBuildNavPick(props: UseInboxQueuesBuildNavPickProps) {
  const { activeId } = props;
  const { navIsCrm, replyFilter, navQueue } = useInboxQueuesNavQueue(props);
  const { next: nextReply, prev: prevReply } = useMemo(
    () => pickAdjacentInQueue(navQueue, activeId),
    [navQueue, activeId],
  );

  return { navIsCrm, replyFilter, navQueue, nextReply, prevReply };
}
