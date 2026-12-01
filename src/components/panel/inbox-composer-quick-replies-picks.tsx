"use client";

import { InboxComposerQuickRepliesPicksCategory } from "@/components/panel/inbox-composer-quick-replies-picks-category";
import { InboxComposerQuickRepliesPicksReply } from "@/components/panel/inbox-composer-quick-replies-picks-reply";
import type { InboxComposerQuickRepliesPicksProps } from "@/components/panel/inbox-composer-quick-replies-picks-props";

export function InboxComposerQuickRepliesPicks({
  active,
  maybeSignalTyping,
  setDraft,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
}: InboxComposerQuickRepliesPicksProps) {
  return (
    <>
      <InboxComposerQuickRepliesPicksCategory
        quickCategory={quickCategory}
        setQuickCategory={setQuickCategory}
        setQuickReplyId={setQuickReplyId}
        quickReplies={quickReplies}
      />
      <InboxComposerQuickRepliesPicksReply
        active={active}
        maybeSignalTyping={maybeSignalTyping}
        setDraft={setDraft}
        quickCategory={quickCategory}
        quickReplyId={quickReplyId}
        setQuickReplyId={setQuickReplyId}
        quickReplies={quickReplies}
      />
    </>
  );
}