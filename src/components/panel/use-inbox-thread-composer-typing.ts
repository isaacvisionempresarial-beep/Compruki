"use client";

import { startTransition, useRef } from "react";

export function useInboxThreadComposerTyping(
  activeId: string | null,
  withinCustomerWindow: boolean,
  typingAction: (payload: FormData) => void,
) {
  const typingSentAtRef = useRef<{ id: string; at: number } | null>(null);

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

  return maybeSignalTyping;
}
