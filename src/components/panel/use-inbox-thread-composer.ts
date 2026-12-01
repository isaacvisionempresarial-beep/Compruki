"use client";

import { useMemo, useRef, useState } from "react";
import { type QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { UseInboxThreadComposerInput } from "@/components/panel/use-inbox-thread-composer-types";
import { buildCustomerWindow } from "@/components/panel/use-inbox-thread-composer-window";
import { useInboxThreadComposerEffects } from "@/components/panel/use-inbox-thread-composer-effects";
import { useInboxThreadComposerTyping } from "@/components/panel/use-inbox-thread-composer-typing";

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
  const [composerKey, setComposerKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [quickCategory, setQuickCategory] = useState<QuickReplyCategory | "">("");
  const [quickReplyId, setQuickReplyId] = useState("");

  const customerWindow = useMemo(
    () => buildCustomerWindow(messages, nowTick),
    [messages, nowTick],
  );
  const withinCustomerWindow = customerWindow.open;

  useInboxThreadComposerEffects({
    sendState,
    draftState,
    activeId,
    composerKey,
    setComposerKey,
    setDraft,
    composerRef,
    withinCustomerWindow,
  });

  const maybeSignalTyping = useInboxThreadComposerTyping(activeId, withinCustomerWindow, typingAction);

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
