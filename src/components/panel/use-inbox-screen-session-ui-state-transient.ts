"use client";

import { useRef, useState } from "react";
import type { UseInboxScreenSessionUiStateInput } from "@/components/panel/use-inbox-screen-session-ui-state-props";

export function useInboxScreenSessionTransientState(initialActiveId: UseInboxScreenSessionUiStateInput["initialActiveId"]) {
  const [phoneCopied, setPhoneCopied] = useState(false); const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [mobilePane, setMobilePane] = useState<"list" | "thread">(initialActiveId ? "thread" : "list");
  const [queueNotice, setQueueNotice] = useState<string | null>(null); const [brokenMediaIds, setBrokenMediaIds] = useState<Record<string, true>>({});
  const activeStampRef = useRef(""); const prevActiveForStampRef = useRef<string | null>(null);
  const openFromNoticeRef = useRef<(conversationId: string) => void>(() => undefined);

  return {
    phoneCopied, setPhoneCopied, copiedMsgId, setCopiedMsgId, mobilePane, setMobilePane,
    queueNotice, setQueueNotice, brokenMediaIds, setBrokenMediaIds,
    activeStampRef, prevActiveForStampRef, openFromNoticeRef,
  };
}
