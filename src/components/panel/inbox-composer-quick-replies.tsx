"use client";

import { InboxComposerQuickRepliesActions } from "@/components/panel/inbox-composer-quick-replies-actions";
import { InboxComposerQuickRepliesPicks } from "@/components/panel/inbox-composer-quick-replies-picks";
import type { InboxComposerQuickRepliesProps } from "@/components/panel/inbox-composer-quick-replies-props";

export function InboxComposerQuickReplies({
  active,
  drafting,
  draftAction,
  maybeSignalTyping,
  shownOrders,
  setDraft,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
}: InboxComposerQuickRepliesProps) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1">
      <InboxComposerQuickRepliesActions
        active={active}
        drafting={drafting}
        draftAction={draftAction}
        maybeSignalTyping={maybeSignalTyping}
        shownOrders={shownOrders}
        setDraft={setDraft}
      />
      <InboxComposerQuickRepliesPicks
        active={active}
        maybeSignalTyping={maybeSignalTyping}
        setDraft={setDraft}
        quickCategory={quickCategory}
        setQuickCategory={setQuickCategory}
        quickReplyId={quickReplyId}
        setQuickReplyId={setQuickReplyId}
        quickReplies={quickReplies}
      />
    </div>
  );
}