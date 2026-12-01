"use client";

import { InboxComposerDraft } from "@/components/panel/inbox-composer-draft";
import { InboxComposerFormComposeQuick } from "@/components/panel/inbox-composer-form-compose-quick";
import type { InboxComposerFormComposeProps } from "@/components/panel/inbox-composer-form-compose-props";

export function InboxComposerFormComposeBody(props: InboxComposerFormComposeProps) {
  const { active, withinCustomerWindow, draft, setDraft, composerKey, composerRef, maybeSignalTyping, sending } =
    props;

  return (
    <>
      {withinCustomerWindow ? <InboxComposerFormComposeQuick {...props} /> : null}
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