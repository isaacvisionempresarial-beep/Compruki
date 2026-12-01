"use client";

import { useRef, useState } from "react";
import { usePanelQuery } from "@/components/panel/panel-shell";
import { type InboxFilterId as FilterId, type InboxStageFilter as StageFilter } from "@/lib/inbox-shared";
import type { UseInboxScreenSessionUiStateInput } from "@/components/panel/use-inbox-screen-session-ui-state-props";
import { useInboxScreenSessionUiStateQueryEffects } from "@/components/panel/use-inbox-screen-session-ui-state-effects";

export type { UseInboxScreenSessionUiStateInput } from "@/components/panel/use-inbox-screen-session-ui-state-props";

export function useInboxScreenSessionUiState({
  initialActiveId,
  initialFilter = "all",
}: UseInboxScreenSessionUiStateInput) {
  const [filter, setFilter] = useState<FilterId>(initialFilter);
  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const panelQuery = usePanelQuery();
  const [query, setQuery] = useState("");
  useInboxScreenSessionUiStateQueryEffects(panelQuery, setQuery, initialFilter, setFilter);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [mobilePane, setMobilePane] = useState<"list" | "thread">(initialActiveId ? "thread" : "list");
  const [queueNotice, setQueueNotice] = useState<string | null>(null);
  const [brokenMediaIds, setBrokenMediaIds] = useState<Record<string, true>>({});
  const activeStampRef = useRef("");
  const prevActiveForStampRef = useRef<string | null>(null);
  const openFromNoticeRef = useRef<(conversationId: string) => void>(() => undefined);

  return {
    filter,
    setFilter,
    stageFilter,
    setStageFilter,
    panelQuery,
    query,
    setQuery,
    phoneCopied,
    setPhoneCopied,
    copiedMsgId,
    setCopiedMsgId,
    mobilePane,
    setMobilePane,
    queueNotice,
    setQueueNotice,
    brokenMediaIds,
    setBrokenMediaIds,
    activeStampRef,
    prevActiveForStampRef,
    openFromNoticeRef,
  };
}