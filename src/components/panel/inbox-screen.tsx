"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect, useMemo, useRef, useState } from "react";
import {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import { InboxConversationAside } from "@/components/panel/inbox-aside";
import { InboxThreadPanel } from "@/components/panel/inbox-thread";
import { usePanelQuery } from "@/components/panel/panel-shell";
import {
  normalizeCrmPhone,
  phonesMatchLast10,
  type PhoneFollowupChip,
  type PhoneOrderChip,
} from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { formatRelativeShort, formatWindowLeft } from "@/lib/format";
import { orderFocusHref } from "@/lib/store-order";
import {
  claimInboxArrivalSignal,
  isInboxArrivalChimeMuted,
  setInboxArrivalChimeMuted,
  unlockInboxArrivalChime,
} from "@/lib/inbox-arrival-chime";
import { subscribePanelPush } from "@/lib/panel-push";
import {
  fillInboxQuickReply,
  inboxMediaLabel,
  INBOX_QUICK_REPLIES,
  orderStatusQuickReply,
  QUICK_REPLY_CATEGORIES,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import {
  assignInboxConversationAction,
  createFollowupFromInboxAction,
  draftInboxReplyAction,
  markAllInboxReadAction,
  moveInboxFollowupStageAction,
  openInboxByPhoneAction,
  type InboxFilterBadgeCounts,
  renameInboxContactAction,
  resolveInboxFollowupAction,
  selectInboxConversationAction,
  sendInboxMessageAction,
  signalInboxTypingAction,
  takeOverInboxBotAction,
  updateInboxFollowupMetaAction,
  updateInboxFollowupNoteAction,
  updateInboxStageAction,
  type InboxActionState,
  type InboxAssignee,
  type InboxTemplateOption,
} from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import {
  bundleFromAction,
  contextAfterSwitch,
  inboxBtn as btn,
  inboxBtnDark as btnDark,
  inboxBtnIconDark as btnIconDark,
  inboxCtrl as ctrl,
  inboxEmptyState as empty,
  isCrmNavFilter,
  isPressureFilter,
  outboundAuthor,
  sortConversationsByCrm,
  type InboxBundle,
  type InboxFilterId as FilterId,
  type InboxStageFilter as StageFilter,
} from "@/lib/inbox-shared";

export function InboxScreen({
  tableReady,
  initialConversations,
  initialActiveId,
  initialMessages,
  initialActiveOrders = [],
  initialActiveOrderExtra = 0,
  initialActiveFollowup = null,
  initialActiveFollowups = [],
  initialCrmById = {},
  assignees,
  templates = [],
  actorUserId,
  roleLabel,
  bootError,
  businessPhoneLabel = "",
  initialFilter = "all",
  filterBadges = null,
  quickReplies = INBOX_QUICK_REPLIES,
}: {
  tableReady: boolean;
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
  assignees: InboxAssignee[];
  templates?: InboxTemplateOption[];
  actorUserId: string;
  roleLabel: string;
  bootError: string | null;
  /** WhatsApp Business del tenant (ej. "301 123 4236") para avisos de ventana. */
  businessPhoneLabel?: string;
  initialFilter?: FilterId;
  /** Conteos exactos de presión (home / deep-link); el listado local puede ser un subset. */
  filterBadges?: InboxFilterBadgeCounts | null;
  quickReplies?: InboxQuickReply[];
}) {
  const [selectState, selectAction] = useActionState(selectInboxConversationAction, empty);
  const [sendState, sendAction, sending] = useActionState(sendInboxMessageAction, empty);
  const [stageState, stageAction, staging] = useActionState(updateInboxStageAction, empty);
  const [assignState, assignAction, assigning] = useActionState(assignInboxConversationAction, empty);
  const [takeOverState, takeOverAction, takingOver] = useActionState(takeOverInboxBotAction, empty);
  const [followState, followAction, following] = useActionState(createFollowupFromInboxAction, empty);
  const [openState, openAction, opening] = useActionState(openInboxByPhoneAction, empty);
  const [readState, readAction, markingRead] = useActionState(markAllInboxReadAction, empty);
  const [renameState, renameAction, renaming] = useActionState(renameInboxContactAction, empty);
  const [, typingAction] = useActionState(signalInboxTypingAction, empty);
  const [draftState, draftAction, drafting] = useActionState(draftInboxReplyAction, empty);
  const [resolveFollowState, resolveFollowAction, resolvingFollow] = useActionState(
    resolveInboxFollowupAction,
    empty,
  );
  const [crmStageState, crmStageAction, movingCrmStage] = useActionState(
    moveInboxFollowupStageAction,
    empty,
  );
  const [crmMetaState, crmMetaAction, savingCrmMeta] = useActionState(
    updateInboxFollowupMetaAction,
    empty,
  );
  const [crmNoteState, crmNoteAction, savingCrmNote] = useActionState(
    updateInboxFollowupNoteAction,
    empty,
  );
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
  const defaultTemplateKey = templates[0] ? `${templates[0].name}::${templates[0].language}` : "";
  const [templateKey, setTemplateKey] = useState(defaultTemplateKey);
  const [templateVarValues, setTemplateVarValues] = useState<Record<string, string>>({});
  const [nowTick, setNowTick] = useState(() => Date.now());
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  /** En móvil: lista o hilo a pantalla completa (en lg se ven ambos). */
  const [mobilePane, setMobilePane] = useState<"list" | "thread">(
    initialActiveId ? "thread" : "list",
  );
  const [queueNotice, setQueueNotice] = useState<string | null>(null);
  const [arrivalNotice, setArrivalNotice] = useState<{
    id: string;
    name: string;
    preview: string;
  } | null>(null);
  const [notifyOffer, setNotifyOffer] = useState(false);
  const [chimeMuted, setChimeMuted] = useState(false);
  const [brokenMediaIds, setBrokenMediaIds] = useState<Record<string, true>>({});
  const prevUnreadRef = useRef<number | null>(null);
  const activeStampRef = useRef("");
  const prevActiveForStampRef = useRef<string | null>(null);
  const openFromNoticeRef = useRef<(conversationId: string) => void>(() => undefined);
  const typingSentAtRef = useRef<{ id: string; at: number } | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (!defaultTemplateKey) return;
    setTemplateKey((current) => current || defaultTemplateKey);
  }, [defaultTemplateKey]);

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    setNotifyOffer(Notification.permission === "default");
  }, []);

  useEffect(() => {
    setChimeMuted(isInboxArrivalChimeMuted());
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setNowTick(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  // Tras enviar, refresca seguido para ver ✓✓ entregado/leído.
  useEffect(() => {
    if (!sendState.ok) return;
    const timers = [2_000, 5_000, 10_000, 18_000].map((ms) =>
      window.setTimeout(() => router.refresh(), ms),
    );
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [sendState.ok, sendState.messages.length, router]);

  const selectedTemplate = useMemo(() => {
    if (!templateKey) return null;
    const [name, language] = templateKey.split("::");
    return templates.find((item) => item.name === name && item.language === language) ?? null;
  }, [templateKey, templates]);

  const templatePositions = useMemo(() => {
    const body = selectedTemplate?.body || "";
    return [
      ...new Set([...body.matchAll(/{{(\d+)}}/g)].map((match) => Number(match[1]))),
    ].sort((a, b) => a - b);
  }, [selectedTemplate]);

  const templateValuesJoined = useMemo(() => {
    if (!templatePositions.length) return "";
    return templatePositions.map((position) => templateVarValues[String(position)]?.trim() || "").join("|");
  }, [templatePositions, templateVarValues]);

  // Última acción gana: antes sendState “pegaba” el hilo y no dejaba cambiar de chat.
  const [bundle, setBundle] = useState<InboxBundle>({
    conversations: initialConversations,
    activeId: initialActiveId,
    messages: initialMessages,
    activeOrders: initialActiveOrders,
    activeOrderExtra: initialActiveOrderExtra,
    activeFollowup: initialActiveFollowup,
    activeFollowups:
      initialActiveFollowups.length > 0
        ? initialActiveFollowups
        : initialActiveFollowup
          ? [initialActiveFollowup]
          : [],
    crmById: initialCrmById,
    ordersForId: initialActiveId,
  });
  const [crmFocusId, setCrmFocusId] = useState<string | null>(
    initialActiveFollowup?.id ?? initialActiveFollowups[0]?.id ?? null,
  );
  const crmQueueAdvanceRef = useRef<(state: InboxActionState, mode: "resolve" | "triage") => void>(
    () => {},
  );
  const crmTriageAdvanceIntentRef = useRef(false);

  useEffect(() => {
    if (!selectState.activeId && !selectState.conversations.length) return;
    setBundle((prev) => bundleFromAction(prev, selectState, "always"));
  }, [selectState]);

  useEffect(() => {
    if (!sendState.activeId && !sendState.ok && !sendState.error) return;
    setBundle((prev) => bundleFromAction(prev, sendState, "keep"));
  }, [sendState]);

  useEffect(() => {
    if (!stageState.activeId && !stageState.ok && !stageState.error) return;
    setBundle((prev) => bundleFromAction(prev, stageState, "keep"));
  }, [stageState]);

  useEffect(() => {
    if (!assignState.activeId && !assignState.ok && !assignState.error) return;
    setBundle((prev) => bundleFromAction(prev, assignState, "keep"));
  }, [assignState]);

  useEffect(() => {
    if (!takeOverState.activeId && !takeOverState.ok && !takeOverState.error) return;
    setBundle((prev) => bundleFromAction(prev, takeOverState, "keep"));
  }, [takeOverState]);

  useEffect(() => {
    if (!followState.activeId && !followState.ok && !followState.error) return;
    setBundle((prev) => bundleFromAction(prev, followState, "keep"));
  }, [followState]);

  useEffect(() => {
    if (!resolveFollowState.activeId && !resolveFollowState.ok && !resolveFollowState.error) return;
    setBundle((prev) => bundleFromAction(prev, resolveFollowState, "keep"));
    if (resolveFollowState.ok) {
      crmQueueAdvanceRef.current(resolveFollowState, "resolve");
    }
  }, [resolveFollowState]);

  useEffect(() => {
    if (!crmStageState.activeId && !crmStageState.ok && !crmStageState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmStageState, "keep"));
    if (crmStageState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmStageState, "triage");
    } else if (crmStageState.ok || crmStageState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmStageState]);

  useEffect(() => {
    if (!crmMetaState.activeId && !crmMetaState.ok && !crmMetaState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmMetaState, "keep"));
    if (crmMetaState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmMetaState, "triage");
    } else if (crmMetaState.ok || crmMetaState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmMetaState]);

  useEffect(() => {
    if (!crmNoteState.activeId && !crmNoteState.ok && !crmNoteState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmNoteState, "keep"));
  }, [crmNoteState]);

  useEffect(() => {
    if (!renameState.activeId && !renameState.ok && !renameState.error) return;
    setBundle((prev) => bundleFromAction(prev, renameState, "keep"));
  }, [renameState]);

  useEffect(() => {
    if (!openState.activeId && !openState.ok && !openState.error) return;
    setBundle((prev) => bundleFromAction(prev, openState, "always"));
    if (openState.activeId) setMobilePane("thread");
  }, [openState]);

  useEffect(() => {
    if (!readState.ok && !readState.error && !readState.conversations.length) return;
    setBundle((prev) => bundleFromAction(prev, readState, "keep"));
  }, [readState]);

  useEffect(() => {
    setBundle((prev) => {
      const nextActive = prev.activeId || initialActiveId;
      const serverHasActive =
        Boolean(nextActive) &&
        (nextActive === initialActiveId ||
          initialConversations.some((item) => item.id === nextActive));
      const useServerThread = Boolean(serverHasActive && nextActive === initialActiveId);
      const keepLocal = !useServerThread && prev.activeId === nextActive;
      return {
        conversations: initialConversations,
        activeId: nextActive,
        // Con ?c= en URL, el refresh trae mensajes del hilo abierto.
        messages: useServerThread ? initialMessages : keepLocal ? prev.messages : initialMessages,
        activeOrders: useServerThread ? initialActiveOrders : keepLocal ? prev.activeOrders : initialActiveOrders,
        activeOrderExtra: useServerThread
          ? initialActiveOrderExtra
          : keepLocal
            ? prev.activeOrderExtra
            : initialActiveOrderExtra,
        activeFollowup: useServerThread
          ? initialActiveFollowup
          : keepLocal
            ? prev.activeFollowup
            : initialActiveFollowup,
        activeFollowups: useServerThread
          ? initialActiveFollowups.length > 0
            ? initialActiveFollowups
            : initialActiveFollowup
              ? [initialActiveFollowup]
              : []
          : keepLocal
            ? prev.activeFollowups
            : initialActiveFollowups.length > 0
              ? initialActiveFollowups
              : initialActiveFollowup
                ? [initialActiveFollowup]
                : [],
        crmById: initialCrmById,
        ordersForId: useServerThread ? initialActiveId : keepLocal ? prev.ordersForId : initialActiveId,
      };
    });
  }, [
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
  ]);

  // Si el chat abierto recibe algo nuevo en el poll, recarga el hilo.
  useEffect(() => {
    const currentId = bundle.activeId;
    if (!currentId) return;
    if (prevActiveForStampRef.current !== currentId) {
      prevActiveForStampRef.current = currentId;
      activeStampRef.current = "";
    }
    const row = initialConversations.find((item) => item.id === currentId);
    if (!row) return;
    const stamp = `${row.id}|${row.lastMessageAt}|${row.lastMessagePreview}|${row.unreadCount}`;
    if (!activeStampRef.current) {
      activeStampRef.current = stamp;
      return;
    }
    if (stamp === activeStampRef.current) return;
    activeStampRef.current = stamp;
    const fd = new FormData();
    fd.set("conversationId", currentId);
    startTransition(() => {
      selectAction(fd);
    });
  }, [initialConversations, bundle.activeId, selectAction]);

  const conversations = bundle.conversations;
  const activeId = bundle.activeId;
  const messages = bundle.messages;

  function navigateInboxFilter(nextFilter: FilterId) {
    setFilter(nextFilter);
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (nextFilter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", nextFilter);
    if (activeId) url.searchParams.set("c", activeId);
    else url.searchParams.delete("c");
    url.searchParams.delete("phone");
    url.searchParams.delete("name");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next === current) return;
    // Presión WA: remount RSC para hidratar la cola; resto: solo URL.
    if (isPressureFilter(nextFilter) || isPressureFilter(filter)) {
      router.replace(next);
    } else {
      window.history.replaceState(null, "", next);
    }
  }

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (filter === "all") url.searchParams.delete("f");
    else url.searchParams.set("f", filter);
    if (activeId) url.searchParams.set("c", activeId);
    else url.searchParams.delete("c");
    // phone/name solo sirven para deep-link de entrada.
    url.searchParams.delete("phone");
    url.searchParams.delete("name");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) window.history.replaceState(null, "", next);
  }, [activeId]);

  const assigneeName = useMemo(() => {
    const map = new Map(assignees.map((item) => [item.userId, item.name || item.email]));
    return (userId: string) => (userId ? map.get(userId) || "Asignado" : "Libre");
  }, [assignees]);

  const unreadTotal = useMemo(
    () => conversations.reduce((sum, item) => sum + (item.unreadCount > 0 ? item.unreadCount : 0), 0),
    [conversations],
  );

  useEffect(() => {
    unlockInboxArrivalChime();
  }, []);

  useEffect(() => {
    const previous = prevUnreadRef.current;
    prevUnreadRef.current = unreadTotal;
    if (previous === null || unreadTotal <= previous) return;
    // Incluye el chat abierto: si no, no suena cuando el cliente escribe en ese hilo.
    const candidate = [...conversations]
      .filter((item) => item.unreadCount > 0)
      .sort((a, b) => (b.lastMessageAt || "").localeCompare(a.lastMessageAt || ""))[0];
    if (!candidate) return;
    const notice = {
      id: candidate.id,
      name: candidate.contactName || candidate.phone,
      preview: candidate.lastMessagePreview || "Nuevo mensaje",
    };
    const key = `inbox:${candidate.id}:${candidate.lastMessageAt}:${unreadTotal}`;
    if (!claimInboxArrivalSignal(key)) return;
    setArrivalNotice(notice);
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "granted" &&
      document.visibilityState !== "visible"
    ) {
      try {
        const desktop = new Notification(`Compruki · ${notice.name}`, {
          body: notice.preview.slice(0, 120),
          tag: `inbox-${notice.id}`,
        });
        desktop.onclick = () => {
          window.focus();
          desktop.close();
          openFromNoticeRef.current(notice.id);
        };
      } catch {
        // Algunos navegadores bloquean Notification sin gesto previo.
      }
    }
  }, [unreadTotal, conversations, activeId]);

  useEffect(() => {
    if (!arrivalNotice) return;
    const id = window.setTimeout(() => setArrivalNotice(null), 8_000);
    return () => window.clearTimeout(id);
  }, [arrivalNotice]);

  const crmById = bundle.crmById;

  const filterCounts = useMemo(() => {
    let mine = 0;
    let unassigned = 0;
    let unread = 0;
    let awaiting = 0;
    let urgent = 0;
    let template = 0;
    let bot = 0;
    let crm = 0;
    let overdue = 0;
    let crmhigh = 0;
    let crmmine = 0;
    let crmtoday = 0;
    const now = Date.now();
    for (const item of conversations) {
      if (item.assignedTo === actorUserId) mine += 1;
      if (!item.assignedTo && item.status !== "closed") unassigned += 1;
      if (item.unreadCount > 0) unread += 1;
      const chip = crmById[item.id];
      if (chip) {
        crm += 1;
        if (chip.overdue) overdue += 1;
        if (chip.high) crmhigh += 1;
        if (chip.assignedTo === actorUserId) crmmine += 1;
        if (chip.dueToday) crmtoday += 1;
      }
      if (item.botQueue && item.status !== "closed") bot += 1;
      if (item.lastDirection === "inbound" && item.status !== "closed") {
        awaiting += 1;
        const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
        if (left && left.leftMs <= 0) template += 1;
        else if (left?.urgent && left.leftMs > 0) urgent += 1;
      }
    }
    const local = {
      all: conversations.length,
      mine,
      unassigned,
      unread,
      awaiting,
      urgent,
      template,
      bot,
      crm,
      overdue,
      crmhigh,
      crmmine,
      crmtoday,
    } satisfies Record<FilterId, number>;
    if (!filterBadges) return local;
    // Preferir el máximo: el servidor ve toda la bandeja; el local refleja acciones de esta sesión.
    return {
      all: local.all,
      mine: Math.max(local.mine, filterBadges.mine),
      unassigned: Math.max(local.unassigned, filterBadges.unassigned),
      unread: Math.max(local.unread, filterBadges.unread),
      awaiting: Math.max(local.awaiting, filterBadges.awaiting),
      urgent: Math.max(local.urgent, filterBadges.urgent),
      template: Math.max(local.template, filterBadges.template),
      bot: Math.max(local.bot, filterBadges.bot),
      crm: Math.max(local.crm, filterBadges.crm),
      overdue: Math.max(local.overdue, filterBadges.overdue),
      crmhigh: Math.max(local.crmhigh, filterBadges.crmhigh),
      crmmine: Math.max(local.crmmine, filterBadges.crmmine),
      crmtoday: Math.max(local.crmtoday, filterBadges.crmtoday),
    } satisfies Record<FilterId, number>;
  }, [conversations, actorUserId, crmById, filterBadges]);

  const busyQueue =
    filterCounts.awaiting > 0 ||
    unreadTotal > 0 ||
    filterCounts.crm > 0 ||
    filterCounts.overdue > 0;

  const awaitingQueue = useMemo(
    () =>
      [...conversations]
        .filter((item) => item.lastDirection === "inbound" && item.status !== "closed")
        // Más urgente primero (menos tiempo de ventana).
        .sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || "")),
    [conversations],
  );

  const urgentQueue = useMemo(
    () =>
      awaitingQueue.filter((item) => {
        const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;
        return Boolean(left?.urgent && left.leftMs > 0);
      }),
    [awaitingQueue, nowTick],
  );

  const templateQueue = useMemo(
    () =>
      awaitingQueue.filter((item) => {
        const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;
        return Boolean(left && left.leftMs <= 0);
      }),
    [awaitingQueue, nowTick],
  );

  const replyQueue =
    filter === "urgent" ? urgentQueue : filter === "template" ? templateQueue : awaitingQueue;
  const replyFilter: FilterId =
    filter === "urgent" ? "urgent" : filter === "template" ? "template" : "awaiting";

  const crmQueue = useMemo(
    () => sortConversationsByCrm(conversations, crmById),
    [conversations, crmById],
  );
  const overdueQueue = useMemo(
    () => crmQueue.filter((item) => Boolean(crmById[item.id]?.overdue)),
    [crmQueue, crmById],
  );
  const crmHighQueue = useMemo(
    () => crmQueue.filter((item) => Boolean(crmById[item.id]?.high)),
    [crmQueue, crmById],
  );
  const crmMineQueue = useMemo(
    () => crmQueue.filter((item) => crmById[item.id]?.assignedTo === actorUserId),
    [crmQueue, crmById, actorUserId],
  );
  const crmTodayQueue = useMemo(
    () => crmQueue.filter((item) => Boolean(crmById[item.id]?.dueToday)),
    [crmQueue, crmById],
  );

  const navIsCrm = isCrmNavFilter(filter);
  const crmNavQueue =
    filter === "overdue"
      ? overdueQueue
      : filter === "crmhigh"
        ? crmHighQueue
        : filter === "crmmine"
          ? crmMineQueue
          : filter === "crmtoday"
            ? crmTodayQueue
            : crmQueue;
  const navQueue = navIsCrm ? crmNavQueue : replyQueue;

  const nextNav = useMemo(() => {
    if (!navQueue.length) return null;
    const currentIndex = navQueue.findIndex((item) => item.id === activeId);
    if (currentIndex < 0) return navQueue[0];
    return navQueue[(currentIndex + 1) % navQueue.length] ?? null;
  }, [navQueue, activeId]);

  const prevNav = useMemo(() => {
    if (!navQueue.length) return null;
    const currentIndex = navQueue.findIndex((item) => item.id === activeId);
    if (currentIndex < 0) return navQueue[navQueue.length - 1] ?? null;
    return navQueue[(currentIndex - 1 + navQueue.length) % navQueue.length] ?? null;
  }, [navQueue, activeId]);

  const nextReply = nextNav;
  const prevReply = prevNav;
  const replyQueueForUi = navQueue;

  function openConversation(conversationId: string, opts?: { claimIfFree?: boolean }) {
    const claim =
      Boolean(opts?.claimIfFree) &&
      !conversations.find((row) => row.id === conversationId)?.assignedTo;
    setMobilePane("thread");
    setQueueNotice(null);
    setBundle((prev) => ({
      ...prev,
      ...contextAfterSwitch(prev, conversationId),
      activeId: conversationId,
      messages: prev.activeId === conversationId ? prev.messages : [],
      conversations: prev.conversations.map((row) =>
        row.id === conversationId
          ? {
              ...row,
              unreadCount: 0,
              ...(claim ? { assignedTo: actorUserId } : {}),
            }
          : row,
      ),
    }));
    startTransition(() => {
      const selectFd = new FormData();
      selectFd.set("conversationId", conversationId);
      selectAction(selectFd);
      if (!claim) return;
      const assignFd = new FormData();
      assignFd.set("conversationId", conversationId);
      assignFd.set("assignedTo", actorUserId);
      assignAction(assignFd);
    });
  }

  function openReply(conversationId: string) {
    setFilter(navIsCrm ? filter : replyFilter);
    openConversation(conversationId, { claimIfFree: true });
  }

  function openCrmQueue(conversationId: string, preferFilter: FilterId = "crm") {
    setFilter(isCrmNavFilter(preferFilter) ? preferFilter : "crm");
    openConversation(conversationId, { claimIfFree: true });
  }

  openFromNoticeRef.current = (conversationId: string) => {
    setArrivalNotice(null);
    setFilter("awaiting");
    openConversation(conversationId, { claimIfFree: true });
  };

  function openNextReply() {
    if (!nextNav) return;
    openReply(nextNav.id);
  }

  function openPrevReply() {
    if (!prevNav) return;
    openReply(prevNav.id);
  }

  function openNextCrm() {
    const queue = navIsCrm ? crmNavQueue : crmQueue;
    if (!queue.length) return;
    const currentIndex = queue.findIndex((item) => item.id === activeId);
    const next =
      currentIndex < 0 ? queue[0] : queue[(currentIndex + 1) % queue.length];
    if (!next) return;
    openCrmQueue(next.id, navIsCrm ? filter : "crm");
  }

  function noteFromLastInbound() {
    const inbound = [...messages]
      .reverse()
      .find((msg) => msg.direction === "inbound" && msg.body.trim());
    const raw = (inbound?.body || "").trim().replace(/\s+/g, " ");
    if (raw.length >= 4) return raw.slice(0, 400);
    return "Seguimiento tras respuesta por WhatsApp";
  }

  function createCrmFollowup(duePreset: "today" | "tomorrow") {
    if (!activeId || following) return;
    const fd = new FormData();
    fd.set("conversationId", activeId);
    fd.set("note", noteFromLastInbound());
    fd.set("priority", "normal");
    fd.set("assignSelf", "1");
    fd.set("duePreset", duePreset);
    startTransition(() => {
      followAction(fd);
    });
  }

  function createCrmHoy() {
    createCrmFollowup("today");
  }

  function createCrmTomorrow() {
    createCrmFollowup("tomorrow");
  }

  function snoozeActiveCrm(duePreset: "today" | "tomorrow" | "plus2" | "plus7" | "clear") {
    if (!active?.id || !activeFollowup || savingCrmMeta) return;
    const fd = new FormData();
    fd.set("conversationId", active.id);
    fd.set("followupId", activeFollowup.id);
    fd.set("priority", activeFollowup.priority);
    fd.set("assignedTo", activeFollowup.assignedTo);
    fd.set("duePreset", duePreset);
    crmTriageAdvanceIntentRef.current = true;
    startTransition(() => {
      crmMetaAction(fd);
    });
  }

  function advanceActiveCrmStage(stage?: FollowupStageId | null) {
    if (!active?.id || !activeFollowup || movingCrmStage) return;
    const next = stage ?? forwardFollowupStage(activeFollowup.stage);
    if (!next) return;
    const fd = new FormData();
    fd.set("conversationId", active.id);
    fd.set("followupId", activeFollowup.id);
    fd.set("stage", next);
    crmTriageAdvanceIntentRef.current = true;
    startTransition(() => {
      crmStageAction(fd);
    });
  }

  function setActiveCrmPriority(priority: "low" | "normal" | "high") {
    if (!active?.id || !activeFollowup || savingCrmMeta) return;
    if (activeFollowup.priority === priority) return;
    const fd = new FormData();
    fd.set("conversationId", active.id);
    fd.set("followupId", activeFollowup.id);
    fd.set("priority", priority);
    fd.set("assignedTo", activeFollowup.assignedTo);
    fd.set("dueAt", activeFollowup.dueAt || "");
    crmTriageAdvanceIntentRef.current = false;
    startTransition(() => {
      crmMetaAction(fd);
    });
  }

  function markActiveCrmHigh() {
    setActiveCrmPriority("high");
  }

  function chipMatchesCrmFilter(
    chip: PhoneFollowupChip | undefined,
    prefer: FilterId,
    userId: string,
  ) {
    if (!chip) return false;
    if (prefer === "overdue") return Boolean(chip.overdue);
    if (prefer === "crmhigh") return Boolean(chip.high);
    if (prefer === "crmmine") return chip.assignedTo === userId;
    if (prefer === "crmtoday") return Boolean(chip.dueToday);
    return true;
  }

  crmQueueAdvanceRef.current = (state, mode) => {
    if (!state.ok) return;
    if (mode === "resolve") {
      if (state.activeFollowups.length > 0) {
        setCrmFocusId(state.activeFollowups[0]!.id);
        return;
      }
    } else {
      // Tras posponer/avanzar: solo salta si estamos en filtro CRM y el chat ya no califica.
      if (!isCrmNavFilter(filter)) return;
      const chip = state.activeId ? state.crmById[state.activeId] : undefined;
      if (chipMatchesCrmFilter(chip, filter, actorUserId)) return;
    }
    const prefer = isCrmNavFilter(filter) ? filter : "crm";
    let queue = sortConversationsByCrm(state.conversations, state.crmById);
    if (prefer === "overdue") {
      queue = queue.filter((row) => Boolean(state.crmById[row.id]?.overdue));
    } else if (prefer === "crmhigh") {
      queue = queue.filter((row) => Boolean(state.crmById[row.id]?.high));
    } else if (prefer === "crmmine") {
      queue = queue.filter((row) => state.crmById[row.id]?.assignedTo === actorUserId);
    } else if (prefer === "crmtoday") {
      queue = queue.filter((row) => Boolean(state.crmById[row.id]?.dueToday));
    }
    const next = queue.find((row) => row.id !== state.activeId) ?? null;
    if (!next) {
      // Si se acabó Venc./Hoy/Alta, sigue con el resto de CRM.
      if (prefer !== "crm") {
        const fallback = sortConversationsByCrm(state.conversations, state.crmById).find(
          (row) => row.id !== state.activeId,
        );
        if (fallback) {
          setQueueNotice(
            prefer === "overdue"
              ? "Fin de vencidos · siguiendo con CRM abiertos"
              : prefer === "crmtoday"
                ? "Fin de hoy · siguiendo con CRM abiertos"
                : prefer === "crmhigh"
                  ? "Fin de alta · siguiendo con CRM abiertos"
                  : prefer === "crmmine"
                    ? "Fin de míos · siguiendo con CRM abiertos"
                    : "Fin de esta cola · siguiendo con CRM abiertos",
          );
          openCrmQueue(fallback.id, "crm");
          return;
        }
      }
      setQueueNotice(
        prefer === "overdue"
          ? "No quedan CRM vencidos en la cola."
          : prefer === "crmtoday"
            ? "No quedan CRM de hoy en la cola."
            : prefer === "crmhigh"
              ? "No quedan CRM de alta en la cola."
              : prefer === "crmmine"
                ? "No quedan CRM míos en la cola."
                : "No quedan seguimientos CRM en la cola.",
      );
      return;
    }
    setQueueNotice(null);
    openCrmQueue(next.id, prefer);
  };

  useEffect(() => {
    const refreshIfVisible = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", refreshIfVisible);
    const intervalMs = busyQueue ? 6_000 : 12_000;
    const id = window.setInterval(refreshIfVisible, intervalMs);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", refreshIfVisible);
      window.clearInterval(id);
    };
  }, [router, busyQueue]);

  useEffect(() => {
    const base = "Inbox WhatsApp";
    document.title = unreadTotal > 0 ? `(${unreadTotal}) ${base}` : base;
    return () => {
      document.title = base;
    };
  }, [unreadTotal]);

  const visible = useMemo(() => {
    const qRaw = (query.trim() || panelQuery.trim()).toLowerCase();
    const q = qRaw.replace(/\s+/g, "");
    const qDigits = qRaw.replace(/\D/g, "");
    const now = nowTick;
    const list = conversations.filter((item) => {
      if (filter === "mine" && item.assignedTo !== actorUserId) return false;
      if (filter === "unassigned" && item.assignedTo) return false;
      if (filter === "unread" && item.unreadCount <= 0) return false;
      if (filter === "crm" && !crmById[item.id]) return false;
      if (filter === "overdue" && !crmById[item.id]?.overdue) return false;
      if (filter === "crmhigh" && !crmById[item.id]?.high) return false;
      if (filter === "crmmine" && crmById[item.id]?.assignedTo !== actorUserId) return false;
      if (filter === "crmtoday" && !crmById[item.id]?.dueToday) return false;
      if (filter === "awaiting" && item.lastDirection !== "inbound") return false;
      if (filter === "urgent") {
        if (item.lastDirection !== "inbound" || item.status === "closed") return false;
        const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
        if (!left?.urgent || left.leftMs <= 0) return false;
      }
      if (filter === "template") {
        if (item.lastDirection !== "inbound" || item.status === "closed") return false;
        const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, now) : null;
        if (!left || left.leftMs > 0) return false;
      }
      if (filter === "bot") {
        if (item.status === "closed" || !item.botQueue) return false;
      }
      if (stageFilter !== "all") {
        const stage = crmById[item.id]?.stage ?? item.pipelineStage;
        if (stage !== stageFilter) return false;
      }
      if (!q) return true;
      const crmNote = crmById[item.id]?.note || "";
      const hay = `${item.contactName} ${item.phone} ${item.lastMessagePreview} ${crmNote}`.toLowerCase();
      if (hay.includes(q)) return true;
      if (qDigits && item.phone.replace(/\D/g, "").includes(qDigits)) return true;
      return phonesMatchLast10(item.phone, qRaw);
    });
    if (isCrmNavFilter(filter)) {
      return sortConversationsByCrm(list, crmById);
    }
    if (
      filter !== "awaiting" &&
      filter !== "urgent" &&
      filter !== "template" &&
      filter !== "bot"
    ) {
      return list;
    }
    // Más urgente primero: menos tiempo de ventana 24 h / más espera bot.
    return [...list].sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || ""));
  }, [conversations, filter, stageFilter, actorUserId, query, panelQuery, nowTick, crmById]);

  const active = useMemo(
    () => conversations.find((item) => item.id === activeId) ?? null,
    [conversations, activeId],
  );
  const phoneKey = active ? normalizeCrmPhone(active.phone) || active.phone : "";
  const contextReady = Boolean(active && bundle.ordersForId === active.id);
  const shownOrders = contextReady ? bundle.activeOrders : [];
  const extraOrders = contextReady ? bundle.activeOrderExtra : 0;
  const openFollowups = contextReady ? bundle.activeFollowups : [];
  const activeFollowup = useMemo(() => {
    if (!contextReady || openFollowups.length === 0) return null;
    return openFollowups.find((item) => item.id === crmFocusId) ?? openFollowups[0] ?? null;
  }, [contextReady, openFollowups, crmFocusId]);

  useEffect(() => {
    if (!contextReady) return;
    if (openFollowups.length === 0) {
      if (crmFocusId) setCrmFocusId(null);
      return;
    }
    if (!openFollowups.some((item) => item.id === crmFocusId)) {
      setCrmFocusId(openFollowups[0]?.id ?? null);
    }
  }, [contextReady, openFollowups, crmFocusId]);

  function cycleCrmFollowup() {
    if (openFollowups.length < 2) return;
    const currentIndex = openFollowups.findIndex((item) => item.id === activeFollowup?.id);
    const next =
      openFollowups[(currentIndex < 0 ? 0 : currentIndex + 1) % openFollowups.length] ?? null;
    if (next) setCrmFocusId(next.id);
  }

  useEffect(() => {
    const firstName =
      (active?.contactName || "").trim().split(/\s+/).filter(Boolean)[0] || "";
    setTemplateVarValues((prev) => {
      const next: Record<string, string> = {};
      for (const position of templatePositions) {
        const key = String(position);
        if (prev[key]?.trim()) next[key] = prev[key];
        else if (position === 1 && firstName && !/^\d+$/.test(firstName)) next[key] = firstName;
        else next[key] = "";
      }
      return next;
    });
  }, [templateKey, selectedTemplate?.body, active?.contactName, templatePositions]);

  const threadRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const [composerKey, setComposerKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [quickCategory, setQuickCategory] = useState<QuickReplyCategory | "">("");
  const [quickReplyId, setQuickReplyId] = useState("");
  const [showFailed, setShowFailed] = useState(false);
  const [threadQuery, setThreadQuery] = useState("");

  const failedCount = useMemo(
    () =>
      messages.filter((msg) => msg.direction === "outbound" && msg.deliveryStatus === "failed")
        .length,
    [messages],
  );

  const threadMessages = useMemo(() => {
    const base =
      showFailed || failedCount === 0
        ? messages
        : messages.filter(
            (msg) => !(msg.direction === "outbound" && msg.deliveryStatus === "failed"),
          );
    const q = threadQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter((msg) => {
      const media = inboxMediaLabel(msg.messageType)?.toLowerCase() || "";
      return msg.body.toLowerCase().includes(q) || media.includes(q);
    });
  }, [messages, showFailed, failedCount, threadQuery]);

  useEffect(() => {
    setShowFailed(false);
    setPhoneCopied(false);
    setCopiedMsgId(null);
    setBrokenMediaIds({});
    setThreadQuery("");
  }, [activeId]);

  useEffect(() => {
    const el = threadRef.current;
    if (!el) return;
    if (threadQuery.trim()) {
      el.scrollTop = 0;
      return;
    }
    el.scrollTop = el.scrollHeight;
  }, [activeId, threadMessages, threadQuery]);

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

  const feedbackError =
    sendState.error ||
    draftState.error ||
    resolveFollowState.error ||
    crmStageState.error ||
    crmMetaState.error ||
    crmNoteState.error ||
    bootError ||
    openState.error ||
    stageState.error ||
    assignState.error ||
    takeOverState.error ||
    renameState.error ||
    followState.error ||
    readState.error ||
    selectState.error;
  const feedbackOk =
    sendState.ok ||
    draftState.ok ||
    resolveFollowState.ok ||
    crmStageState.ok ||
    crmMetaState.ok ||
    crmNoteState.ok ||
    openState.ok ||
    stageState.ok ||
    assignState.ok ||
    takeOverState.ok ||
    renameState.ok ||
    followState.ok ||
    readState.ok;
  const feedbackOkIsWarn = Boolean(feedbackOk && /no se pudo/i.test(feedbackOk));

  function deliveryMark(status: string, outbound: boolean, detail = "") {
    if (!outbound) return null;
    const s = status.toLowerCase();
    if (s === "failed") {
      return {
        text: "!",
        title: detail || "Falló el envío",
        className: "text-[#fecaca]",
      };
    }
    if (s === "read") return { text: "✓✓", title: "Leído", className: "text-[#7dd3fc]" };
    if (s === "delivered") return { text: "✓✓", title: "Entregado", className: "text-on-dark/70" };
    if (s === "sent") return { text: "✓", title: "Enviado a Meta…", className: "text-on-dark/55" };
    return status ? { text: status, title: status, className: "text-on-dark/55" } : null;
  }

  const customerWindow = useMemo(() => {
    const lastInbound = [...messages].reverse().find((msg) => msg.direction === "inbound");
    if (!lastInbound) return { open: false, leftLabel: "", urgent: false };
    const endsAt = new Date(lastInbound.createdAt).getTime() + 24 * 60 * 60 * 1000;
    const leftMs = endsAt - nowTick;
    if (!Number.isFinite(leftMs) || leftMs <= 0) {
      return { open: false, leftLabel: "", urgent: false };
    }
    const hours = Math.floor(leftMs / 3_600_000);
    const mins = Math.floor((leftMs % 3_600_000) / 60_000);
    const leftLabel = hours > 0 ? `${hours}h ${mins}m` : `${Math.max(1, mins)}m`;
    return { open: true, leftLabel, urgent: leftMs < 2 * 3_600_000 };
  }, [messages, nowTick]);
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

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === "Escape") {
        if (threadQuery.trim()) {
          event.preventDefault();
          setThreadQuery("");
          return;
        }
        if (arrivalNotice) {
          event.preventDefault();
          setArrivalNotice(null);
          return;
        }
      }
      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable) {
          return;
        }
      }
      const key = event.key.toLowerCase();
      if ((key === "n" || key === "t") && active?.id && !activeFollowup) {
        event.preventDefault();
        if (key === "t") createCrmHoy();
        else createCrmTomorrow();
        return;
      }
      if (key === "s" && activeFollowup && active?.id) {
        event.preventDefault();
        advanceActiveCrmStage();
        return;
      }
      if (key === "p" && activeFollowup && active?.id) {
        event.preventDefault();
        markActiveCrmHigh();
        return;
      }
      if (key === "c" && activeFollowup && active?.id) {
        event.preventDefault();
        snoozeActiveCrm("clear");
        return;
      }
      if ((key === "h" || key === "d" || key === "m" || key === "t") && activeFollowup && active?.id) {
        event.preventDefault();
        if (key === "h" || key === "d") {
          if (resolvingFollow) return;
          const fd = new FormData();
          fd.set("conversationId", active.id);
          fd.set("followupId", activeFollowup.id);
          fd.set("status", key === "d" ? "dismissed" : "done");
          startTransition(() => {
            resolveFollowAction(fd);
          });
          return;
        }
        snoozeActiveCrm(key === "t" ? "today" : "tomorrow");
        return;
      }
      const goNext = event.key === "]" || event.code === "BracketRight";
      const goPrev = event.key === "[" || event.code === "BracketLeft";
      if (!goNext && !goPrev) return;
      if (!(goNext ? nextReply : prevReply)) return;
      event.preventDefault();
      if (goNext) openNextReply();
      else openPrevReply();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    arrivalNotice,
    threadQuery,
    nextReply,
    prevReply,
    replyFilter,
    navIsCrm,
    conversations,
    actorUserId,
    selectAction,
    assignAction,
    active,
    activeFollowup,
    resolvingFollow,
    savingCrmMeta,
    movingCrmStage,
    following,
    resolveFollowAction,
    crmMetaAction,
    crmStageAction,
    followAction,
    messages,
  ]);

  if (!tableReady) {
    return (
      <div className="mx-auto max-w-[900px] pb-6">
        <h1 className="text-xl font-extrabold tracking-tight">Inbox WhatsApp</h1>
        <p role="status" className="mt-3 rounded-[10px] bg-warning-tint px-3 py-2 text-sm text-warning">
          Falta <code className="text-ink">021_whatsapp_inbox_crm.sql</code> en Supabase.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-2 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-xl leading-6 font-extrabold tracking-tight">Inbox WhatsApp</h1>
          <p className="text-xs text-muted">Meta · CRM · {roleLabel}</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1.5">
          <div className="flex items-center gap-1">
          {!navIsCrm && crmQueue.length > 0 ? (
            <button
              type="button"
              className={btn}
              title="Cola de seguimientos CRM abiertos (vence → alta); te asigna si está libre"
              onClick={openNextCrm}
            >
              Sig. CRM
              {crmQueue.length > 1 ? ` (${crmQueue.length})` : ""}
            </button>
          ) : null}
          {replyQueueForUi.length > 0 ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                className={btn}
                title={
                  filter === "overdue"
                    ? "Anterior CRM vencido (tecla [); te asigna si está libre"
                    : filter === "crmtoday"
                      ? "Anterior CRM de hoy (tecla [); te asigna si está libre"
                      : filter === "crmhigh"
                        ? "Anterior CRM alta (tecla [); te asigna si está libre"
                        : filter === "crmmine"
                          ? "Anterior CRM mío (tecla [); te asigna si está libre"
                          : navIsCrm
                            ? "Anterior seguimiento CRM (tecla [); te asigna si está libre"
                            : replyFilter === "urgent"
                              ? "Anterior ventana <2 h (tecla [); te asigna si está libre"
                              : replyFilter === "template"
                                ? "Anterior que necesita plantilla (tecla [); te asigna si está libre"
                                : "Anterior por responder (tecla [); te asigna si está libre"
                }
                disabled={!prevReply || replyQueueForUi.length < 2}
                onClick={openPrevReply}
              >
                Ant.
              </button>
              <button
                type="button"
                className={btnDark}
                title={
                  filter === "overdue"
                    ? "Siguiente CRM vencido (tecla ]); te asigna si está libre"
                    : filter === "crmtoday"
                      ? "Siguiente CRM de hoy (tecla ]); te asigna si está libre"
                      : filter === "crmhigh"
                        ? "Siguiente CRM alta (tecla ]); te asigna si está libre"
                        : filter === "crmmine"
                          ? "Siguiente CRM mío (tecla ]); te asigna si está libre"
                          : navIsCrm
                            ? "Siguiente seguimiento CRM (tecla ]); te asigna si está libre"
                            : replyFilter === "urgent"
                              ? "Siguiente ventana <2 h (tecla ]); te asigna si está libre"
                              : replyFilter === "template"
                                ? "Siguiente que necesita plantilla (tecla ]); te asigna si está libre"
                                : "Siguiente por responder (tecla ]); te asigna si está libre"
                }
                onClick={openNextReply}
              >
                {filter === "overdue"
                  ? "Sig. Venc."
                  : filter === "crmtoday"
                    ? "Sig. Hoy"
                    : filter === "crmhigh"
                      ? "Sig. Alta"
                      : filter === "crmmine"
                        ? "Sig. Míos"
                        : navIsCrm
                          ? "Sig. CRM"
                          : replyFilter === "urgent"
                            ? "Sig. <2h"
                            : replyFilter === "template"
                              ? "Sig. Plant."
                              : "Sig. Resp."}
                {replyQueueForUi.length > 1 ? ` (${replyQueueForUi.length})` : ""}
              </button>
            </div>
          ) : null}
          </div>
          <div className="flex items-center gap-1 border-l border-line pl-1.5">
          <button
            type="button"
            className={btn}
            title={
              chimeMuted
                ? "Activar pitido al llegar un mensaje"
                : "Silenciar pitido al llegar un mensaje"
            }
            aria-pressed={chimeMuted}
            onClick={() => {
              const next = !chimeMuted;
              setChimeMuted(next);
              setInboxArrivalChimeMuted(next);
            }}
          >
            {chimeMuted ? "Mute" : "Sonido"}
          </button>
          {notifyOffer ? (
            <button
              type="button"
              className={btn}
              title="Activar avisos push (WhatsApp, pedidos, incidencias) aunque el panel esté cerrado"
              onClick={() => {
                void subscribePanelPush().then((result) => {
                  setNotifyOffer(
                    typeof Notification !== "undefined" && Notification.permission === "default",
                  );
                  if (!result.ok && typeof Notification !== "undefined") {
                    setNotifyOffer(Notification.permission === "default");
                  }
                });
              }}
            >
              Avisos
            </button>
          ) : null}
          <Link href="/panel/whatsapp" className={btn} title="Conexión Meta WhatsApp">
            Meta
          </Link>
          </div>
        </div>
      </div>

      {feedbackError && !sendState.error ? (
        <p className="text-xs text-danger">{feedbackError}</p>
      ) : null}
      {feedbackOk && !sendState.ok ? (
        <p className={cx("text-xs", feedbackOkIsWarn ? "text-warning" : "text-success")}>
          {feedbackOk}
        </p>
      ) : null}
      {queueNotice ? (
        <p role="status" className="text-xs font-medium text-muted">
          {queueNotice}
          <button
            type="button"
            className="ml-2 font-semibold text-ink underline-offset-2 hover:underline"
            onClick={() => setQueueNotice(null)}
          >
            Cerrar
          </button>
        </p>
      ) : null}

      {arrivalNotice ? (
        <div
          role="status"
          className="elevate-1 flex items-center gap-2 rounded-[10px] border border-line bg-card px-2.5 py-2"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-ink">
              Nuevo · {arrivalNotice.name}
            </p>
            <p className="truncate text-[11px] text-muted">{arrivalNotice.preview}</p>
          </div>
          <button
            type="button"
            className={btnDark}
            title="Abrir y asignarme si está libre"
            onClick={() => {
              const id = arrivalNotice.id;
              setArrivalNotice(null);
              setFilter("awaiting");
              openConversation(id, { claimIfFree: true });
            }}
          >
            Abrir
          </button>
          <button
            type="button"
            className={btn}
            aria-label="Cerrar aviso (Esc)"
            title="Cerrar (Esc)"
            onClick={() => setArrivalNotice(null)}
          >
            ×
          </button>
        </div>
      ) : null}

      <div className="grid min-h-[min(78vh,42rem)] gap-2 lg:grid-cols-[220px_minmax(0,1fr)]">
        <InboxConversationAside
          activeId={activeId}
          mobilePane={mobilePane}
          openAction={openAction}
          opening={opening}
          query={query}
          setQuery={setQuery}
          panelQuery={panelQuery}
          filter={filter}
          navigateInboxFilter={navigateInboxFilter}
          filterCounts={filterCounts}
          stageFilter={stageFilter}
          setStageFilter={setStageFilter}
          unreadTotal={unreadTotal}
          readAction={readAction}
          markingRead={markingRead}
          visible={visible}
          conversations={conversations}
          crmById={crmById}
          nowTick={nowTick}
          openConversation={openConversation}
          assigneeName={assigneeName}
        />

        <InboxThreadPanel
          activeId={activeId}
          mobilePane={mobilePane}
          setMobilePane={setMobilePane}
          active={active}
          renameAction={renameAction}
          renaming={renaming}
          copyActivePhone={copyActivePhone}
          phoneCopied={phoneCopied}
          assignAction={assignAction}
          assigning={assigning}
          assigneeName={assigneeName}
          activeFollowup={activeFollowup}
          assignees={assignees}
          actorUserId={actorUserId}
          takeOverAction={takeOverAction}
          takingOver={takingOver}
          filter={filter}
          stageAction={stageAction}
          staging={staging}
          followAction={followAction}
          following={following}
          createCrmHoy={createCrmHoy}
          createCrmTomorrow={createCrmTomorrow}
          contextReady={contextReady}
          shownOrders={shownOrders}
          extraOrders={extraOrders}
          phoneKey={phoneKey}
          openFollowups={openFollowups}
          cycleCrmFollowup={cycleCrmFollowup}
          crmById={crmById}
          crmStageAction={crmStageAction}
          movingCrmStage={movingCrmStage}
          crmTriageAdvanceIntentRef={crmTriageAdvanceIntentRef}
          crmNoteAction={crmNoteAction}
          savingCrmNote={savingCrmNote}
          resolveFollowAction={resolveFollowAction}
          resolvingFollow={resolvingFollow}
          crmMetaAction={crmMetaAction}
          savingCrmMeta={savingCrmMeta}
          advanceActiveCrmStage={advanceActiveCrmStage}
          snoozeActiveCrm={snoozeActiveCrm}
          markActiveCrmHigh={markActiveCrmHigh}
          threadQuery={threadQuery}
          setThreadQuery={setThreadQuery}
          messages={messages}
          failedCount={failedCount}
          showFailed={showFailed}
          setShowFailed={setShowFailed}
          threadRef={threadRef}
          threadMessages={threadMessages}
          brokenMediaIds={brokenMediaIds}
          setBrokenMediaIds={setBrokenMediaIds}
          copyMessageBody={copyMessageBody}
          copiedMsgId={copiedMsgId}
          deliveryMark={deliveryMark}
          withinCustomerWindow={withinCustomerWindow}
          customerWindow={customerWindow}
          sendAction={sendAction}
          sending={sending}
          sendState={sendState}
          draft={draft}
          setDraft={setDraft}
          composerKey={composerKey}
          composerRef={composerRef}
          maybeSignalTyping={maybeSignalTyping}
          quickCategory={quickCategory}
          setQuickCategory={setQuickCategory}
          quickReplyId={quickReplyId}
          setQuickReplyId={setQuickReplyId}
          quickReplies={quickReplies}
          templates={templates}
          templateKey={templateKey}
          setTemplateKey={setTemplateKey}
          selectedTemplate={selectedTemplate}
          templatePositions={templatePositions}
          templateVarValues={templateVarValues}
          setTemplateVarValues={setTemplateVarValues}
          templateValuesJoined={templateValuesJoined}
          businessPhoneLabel={businessPhoneLabel}
          draftAction={draftAction}
          drafting={drafting}
          navIsCrm={navIsCrm}
          nextReply={nextReply}
          openNextReply={openNextReply}
        />
      </div>
    </div>
  );
}
