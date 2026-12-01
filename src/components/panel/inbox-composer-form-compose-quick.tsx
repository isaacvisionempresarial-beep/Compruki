"use client";

import { InboxComposerQuickReplies } from "@/components/panel/inbox-composer-quick-replies";
import type { InboxComposerFormComposeProps } from "@/components/panel/inbox-composer-form-compose-props";

export function InboxComposerFormComposeQuick(
  props: Pick<
    InboxComposerFormComposeProps,
    | "active"
    | "drafting"
    | "draftAction"
    | "maybeSignalTyping"
    | "shownOrders"
    | "setDraft"
    | "quickCategory"
    | "setQuickCategory"
    | "quickReplyId"
    | "setQuickReplyId"
    | "quickReplies"
  >,
) {
  return (
    <InboxComposerQuickReplies
      active={props.active}
      drafting={props.drafting}
      draftAction={props.draftAction}
      maybeSignalTyping={props.maybeSignalTyping}
      shownOrders={props.shownOrders}
      setDraft={props.setDraft}
      quickCategory={props.quickCategory}
      setQuickCategory={props.setQuickCategory}
      quickReplyId={props.quickReplyId}
      setQuickReplyId={props.setQuickReplyId}
      quickReplies={props.quickReplies}
    />
  );
}