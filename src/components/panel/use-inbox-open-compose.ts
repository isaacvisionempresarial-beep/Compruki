"use client";

import { useInboxOpenConversation } from "@/components/panel/use-inbox-open-conversation";
import { useInboxOpenNavigate } from "@/components/panel/use-inbox-open-navigate";
import type { UseInboxOpenProps } from "@/components/panel/use-inbox-open-props";

export function useInboxOpenCompose(props: UseInboxOpenProps) {
  const { router, ...conversationInput } = props;
  const { navigateInboxFilter } = useInboxOpenNavigate({
    filter: props.filter,
    setFilter: props.setFilter,
    activeId: props.activeId,
    router,
  });
  const conversationOpen = useInboxOpenConversation(conversationInput);

  return {
    navigateInboxFilter,
    ...conversationOpen,
  };
}