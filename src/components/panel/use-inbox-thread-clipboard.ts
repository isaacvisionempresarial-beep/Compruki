"use client";

import { type Dispatch, type SetStateAction } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function useInboxThreadClipboard({
  active,
  setPhoneCopied,
  setCopiedMsgId,
}: {
  active: InboxConversation | null;
  setPhoneCopied: (value: boolean) => void;
  setCopiedMsgId: Dispatch<SetStateAction<string | null>>;
}) {
  async function copyActivePhone() {
    if (!active?.phone) return;
    try {
      await navigator.clipboard.writeText(active.phone);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 1600);
    } catch {
      setPhoneCopied(false);
    }
  }

  async function copyMessageBody(messageId: string, body: string) {
    const text = body.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgId(messageId);
      window.setTimeout(() => {
        setCopiedMsgId((current) => (current === messageId ? null : current));
      }, 1400);
    } catch {
      setCopiedMsgId(null);
    }
  }

  return { copyActivePhone, copyMessageBody };
}