import { InboxComposerFormCompose } from "@/components/panel/inbox-composer-form-compose";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";

export function InboxComposerFormBodyCompose(props: InboxComposerFormProps) {
  return (
    <InboxComposerFormCompose
      active={props.active}
      withinCustomerWindow={props.withinCustomerWindow}
      draft={props.draft}
      setDraft={props.setDraft}
      composerKey={props.composerKey}
      composerRef={props.composerRef}
      maybeSignalTyping={props.maybeSignalTyping}
      drafting={props.drafting}
      draftAction={props.draftAction}
      quickCategory={props.quickCategory}
      setQuickCategory={props.setQuickCategory}
      quickReplyId={props.quickReplyId}
      setQuickReplyId={props.setQuickReplyId}
      quickReplies={props.quickReplies}
      shownOrders={props.shownOrders}
      sending={props.sending}
    />
  );
}