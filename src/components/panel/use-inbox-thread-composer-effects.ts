"use client";

import { useEffect, type Dispatch, type RefObject, type SetStateAction } from "react";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export function useInboxThreadComposerEffects({
  sendState,
  draftState,
  activeId,
  composerKey,
  setComposerKey,
  setDraft,
  composerRef,
  withinCustomerWindow,
}: {
  sendState: InboxActionState;
  draftState: InboxActionState;
  activeId: string | null;
  composerKey: number;
  setComposerKey: Dispatch<SetStateAction<number>>;
  setDraft: Dispatch<SetStateAction<string>>;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  withinCustomerWindow: boolean;
}) {
  useEffect(() => {
    if (sendState.ok) setComposerKey((n) => n + 1);
  }, [sendState.ok, sendState.messages.length, setComposerKey]);

  useEffect(() => {
    const text = draftState.draft?.trim();
    if (!text) return;
    setDraft(text);
    window.requestAnimationFrame(() => {
      composerRef.current?.focus({ preventScroll: true });
    });
  }, [draftState.draft, draftState.ok, setDraft, composerRef]);

  useEffect(() => {
    setDraft("");
  }, [activeId, composerKey, setDraft]);

  useEffect(() => {
    if (!withinCustomerWindow) return;
    const el = composerRef.current;
    if (!el || el.disabled) return;
    el.focus({ preventScroll: true });
  }, [activeId, composerKey, withinCustomerWindow, composerRef]);
}
