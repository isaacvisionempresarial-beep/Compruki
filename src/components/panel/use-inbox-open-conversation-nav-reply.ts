import type { UseInboxOpenConversationInput } from "@/components/panel/use-inbox-open-conversation-types";

type OpenConversation = (
  conversationId: string,
  opts?: { claimIfFree?: boolean },
) => void;

export function createInboxOpenReplyHelpers(
  input: Pick<
    UseInboxOpenConversationInput,
    "filter" | "setFilter" | "navIsCrm" | "replyFilter" | "nextReply" | "prevReply"
  >,
  openConversation: OpenConversation,
) {
  const { filter, setFilter, navIsCrm, replyFilter, nextReply, prevReply } = input;

  function openReply(conversationId: string) {
    setFilter(navIsCrm ? filter : replyFilter);
    openConversation(conversationId, { claimIfFree: true });
  }

  function openNextReply() {
    if (!nextReply) return;
    openReply(nextReply.id);
  }

  function openPrevReply() {
    if (!prevReply) return;
    openReply(prevReply.id);
  }

  return { openReply, openNextReply, openPrevReply };
}
