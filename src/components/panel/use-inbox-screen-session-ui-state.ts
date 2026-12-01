"use client";

import { useEffect, useRef, useState } from "react";
import { usePanelQuery } from "@/components/panel/panel-shell";
import {
  type InboxFilterId as FilterId,
  type InboxStageFilter as StageFilter,
} from "@/lib/inbox-shared";

export type UseInboxScreenSessionUiStateInput = {
  initialActiveId: string | null;
  initialFilter?: FilterId;
};

export function useInboxScreenSessionUiState({
  initialActiveId,
  initialFilter = "all",
}: UseInboxScreenSessionUiStateInput) {
  const [filter, setFilter] = useState<FilterId>(initialFilter);
  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const panelQuery = usePanelQuery();
  const [query, setQuery] = useState("");
  useEffect(() => {
    setQuery(panelQuery);
  }, [panelQuery]);
  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  /** En móvil: lista o hilo a pantalla completa (en lg se ven ambos). */
  const [mobilePane, setMobilePane] = useState<"list" | "thread">(
    initialActiveId ? "thread" : "list",
  );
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