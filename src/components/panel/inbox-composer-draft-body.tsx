"use client";

import { cx } from "@/lib/cx";
import { inboxBtnDark as btnDark } from "@/lib/inbox-shared";
import { InboxComposerDraftBodyTextarea } from "@/components/panel/inbox-composer-draft-body-textarea";
import type { InboxComposerDraftProps } from "@/components/panel/inbox-composer-draft-props";

export function InboxComposerDraftBody({
  activeId,
  composerKey,
  composerRef,
  draft,
  setDraft,
  withinCustomerWindow,
  maybeSignalTyping,
  sending,
}: InboxComposerDraftProps) {
  return (
    <div className="flex items-stretch gap-1.5">
      <InboxComposerDraftBodyTextarea
        activeId={activeId}
        composerKey={composerKey}
        composerRef={composerRef}
        draft={draft}
        setDraft={setDraft}
        withinCustomerWindow={withinCustomerWindow}
        maybeSignalTyping={maybeSignalTyping}
      />
      <button
        type="submit"
        name="mode"
        value="text"
        disabled={sending || !withinCustomerWindow || !draft.trim()}
        className={cx(btnDark, "self-end")}
      >
        {sending ? "…" : "Enviar"}
      </button>
    </div>
  );
}