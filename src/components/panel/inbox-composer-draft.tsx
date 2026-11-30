"use client";

import { type Dispatch, type RefObject, type SetStateAction } from "react";
import { cx } from "@/lib/cx";
import { inboxBtnDark as btnDark } from "@/lib/inbox-shared";

export function InboxComposerDraft({
  activeId,
  composerKey,
  composerRef,
  draft,
  setDraft,
  withinCustomerWindow,
  maybeSignalTyping,
  sending,
}: {
  activeId: string;
  composerKey: number;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  withinCustomerWindow: boolean;
  maybeSignalTyping: () => void;
  sending: boolean;
}) {
  return (
    <div className="flex items-stretch gap-1.5">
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