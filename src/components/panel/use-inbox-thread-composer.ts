"use client";

import {
  startTransition,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { type QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { UseInboxThreadComposerInput } from "@/components/panel/use-inbox-thread-composer-types";
import { buildCustomerWindow } from "@/components/panel/use-inbox-thread-composer-window";

/** Composer, ventana 24h del cliente e indicador de escritura. */
export function useInboxThreadComposer({
  activeId,
  messages,
  nowTick,
  sendState,
  draftState,
  typingAction,
}: UseInboxThreadComposerInput) {
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const typingSentAtRef = useRef<{ id: string; at: number } | null>(null);
  const [composerKey, setComposerKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [quickCategory, setQuickCategory] = useState<QuickReplyCategory | "">("");
  const [quickReplyId, setQuickReplyId] = useState("");

  useEffect(() => {
    if (sendState.ok) setComposerKey((n) => n + 1);
  }, [sendState.ok, sendState.messages.length]);

  useEffect(() => {
    const text = draftState.draft?.trim();
    if (!text) return;
    setDraft(text);
    window.requestAnimationFrame(() => {
      composerRef.current?.focus({ preventScroll: true });
    });
  }, [draftState.draft, draftState.ok]);

  useEffect(() => {
    setDraft("");
  }, [activeId, composerKey]);

  const customerWindow = useMemo(
    () => buildCustomerWindow(messages, nowTick),
    [messages, nowTick],
  );
  const withinCustomerWindow = customerWindow.open;

  useEffect(() => {
    if (!withinCustomerWindow) return;
    const el = composerRef.current;
    if (!el || el.disabled) return;
    el.focus({ preventScroll: true });
  }, [activeId, composerKey, withinCustomerWindow]);

  function maybeSignalTyping() {
    if (!activeId || !withinCustomerWindow) return;
    const now = Date.now();
    const prev = typingSentAtRef.current;
    if (prev?.id === activeId && now - prev.at < 20_000) return;
    typingSentAtRef.current = { id: activeId, at: now };
    const fd = new FormData();
    fd.set("conversationId", activeId);
    startTransition(() => {
      typingAction(fd);
    });
  }

  return {
    composerRef,
    composerKey,
    draft,
    setDraft,
    quickCategory,
    setQuickCategory,
    quickReplyId,
    setQuickReplyId,
    customerWindow,
    withinCustomerWindow,
    maybeSignalTyping,
  };
}
