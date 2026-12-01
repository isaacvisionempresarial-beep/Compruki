"use client";

import { InboxComposerDraft } from "@/components/panel/inbox-composer-draft";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";
import { InboxComposerQuickReplies } from "@/components/panel/inbox-composer-quick-replies";

type ComposeProps = Pick<
  InboxComposerFormProps,
  | "active"
  | "withinCustomerWindow"
  | "draft"
  | "setDraft"
  | "composerKey"
  | "composerRef"
  | "maybeSignalTyping"
  | "drafting"
  | "draftAction"
  | "quickCategory"
  | "setQuickCategory"
  | "quickReplyId"
  | "setQuickReplyId"
  | "quickReplies"
  | "shownOrders"
  | "sending"
>;

export function InboxComposerFormCompose(props: ComposeProps) {
  const {
    active,
    withinCustomerWindow,
    draft,
    setDraft,
    composerKey,
    composerRef,
    maybeSignalTyping,
    drafting,
    draftAction,
    quickCategory,
    setQuickCategory,
    quickReplyId,
    setQuickReplyId,
    quickReplies,
    shownOrders,
    sending,
  } = props;

  return (
    <>
      {withinCustomerWindow ? (
        <InboxComposerQuickReplies
          active={active}
          drafting={drafting}
          draftAction={draftAction}
          maybeSignalTyping={maybeSignalTyping}
          shownOrders={shownOrders}
          setDraft={setDraft}
          quickCategory={quickCategory}
          setQuickCategory={setQuickCategory}
          quickReplyId={quickReplyId}
          setQuickReplyId={setQuickReplyId}
          quickReplies={quickReplies}
        />
      ) : null}
      <InboxComposerDraft
        activeId={active.id}
        composerKey={composerKey}
        composerRef={composerRef}
        draft={draft}
        setDraft={setDraft}
        withinCustomerWindow={withinCustomerWindow}
        maybeSignalTyping={maybeSignalTyping}
        sending={sending}
      />
    </>
  );
}