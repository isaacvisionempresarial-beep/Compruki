"use client";

import type { InboxComposerDraftProps } from "@/components/panel/inbox-composer-draft-props";

export function InboxComposerDraftBodyTextarea({
  activeId,
  composerKey,
  composerRef,
  draft,
  setDraft,
  withinCustomerWindow,
  maybeSignalTyping,
}: Pick<
  InboxComposerDraftProps,
  "activeId" | "composerKey" | "composerRef" | "draft" | "setDraft" | "withinCustomerWindow" | "maybeSignalTyping"
>) {
  return (
    <textarea
      key={`body-${activeId}-${composerKey}`}
      ref={composerRef}
      name="body"
      rows={4}
      value={draft}
      onChange={(event) => {
        setDraft(event.target.value);
        maybeSignalTyping();
      }}
      onFocus={() => maybeSignalTyping()}
      placeholder={
        withinCustomerWindow
          ? "Escribe el mensaje… (Enter envía, Shift+Enter salto de línea)"
          : "Texto libre bloqueado — usa plantilla Meta"
      }
      disabled={!withinCustomerWindow}
      onKeyDown={(event) => {
        if (!withinCustomerWindow) return;
        if (event.key !== "Enter" || event.shiftKey) return;
        event.preventDefault();
        event.currentTarget.form?.requestSubmit();
      }}
      className="min-h-[5.5rem] max-h-48 flex-1 resize-y rounded-[8px] border border-line bg-canvas px-2.5 py-2 text-sm leading-snug outline-none focus:border-ink disabled:opacity-60"
    />
  );
}