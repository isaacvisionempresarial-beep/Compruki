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

const empty: InboxActionState = {
  error: null,
  ok: null,
  draft: null,
  conversations: [],
  activeId: null,
  messages: [],
  activeOrders: [],
  activeOrderExtra: 0,
  activeFollowup: null,
  activeFollowups: [],
  crmById: {},
};

type InboxBundle = {
  conversations: InboxConversation[];
  activeId: string | null;
  messages: InboxMessage[];
  activeOrders: PhoneOrderChip[];
  activeOrderExtra: number;
  activeFollowup: PhoneFollowupChip | null;
  activeFollowups: PhoneFollowupChip[];
  crmById: Record<string, PhoneFollowupChip>;
  ordersForId: string | null;
};

function bundleFromAction(prev: InboxBundle, state: InboxActionState, mode: "always" | "keep"): InboxBundle {
  const useThread = mode === "always" || Boolean(state.activeId);
  const useList = state.conversations.length > 0;
  return {
    conversations: useList ? state.conversations : prev.conversations,
    activeId: mode === "always" ? state.activeId : state.activeId || prev.activeId,
    messages: useThread ? state.messages : prev.messages,
    activeOrders: useThread ? state.activeOrders : prev.activeOrders,
    activeOrderExtra: useThread ? state.activeOrderExtra : prev.activeOrderExtra,
    activeFollowup: useThread ? state.activeFollowup : prev.activeFollowup,
    activeFollowups: useThread ? state.activeFollowups : prev.activeFollowups,
    crmById: useList ? state.crmById : prev.crmById,
    ordersForId: useThread ? state.activeId : prev.ordersForId,
  };
}

function contextAfterSwitch(prev: InboxBundle, conversationId: string) {
  if (prev.activeId === conversationId) {
    return {
      activeOrders: prev.activeOrders,
      activeOrderExtra: prev.activeOrderExtra,
      activeFollowup: prev.activeFollowup,
      activeFollowups: prev.activeFollowups,
      ordersForId: prev.ordersForId,
    };
  }
  return {
    activeOrders: [] as PhoneOrderChip[],
    activeOrderExtra: 0,
    activeFollowup: null as PhoneFollowupChip | null,
    activeFollowups: [] as PhoneFollowupChip[],
    ordersForId: null as string | null,
  };
}

type FilterId =
  | "all"
  | "mine"
  | "unassigned"
  | "unread"
  | "awaiting"
  | "urgent"
  | "template"
  | "bot"
  | "crm"
  | "overdue"
  | "crmhigh"
  | "crmmine"
  | "crmtoday";
type StageFilter = "all" | FollowupStageId;

function isCrmNavFilter(filter: FilterId) {
  return (
    filter === "crm" ||
    filter === "overdue" ||
    filter === "crmhigh" ||
    filter === "crmmine" ||
    filter === "crmtoday"
  );
}

/** Filtros que pack() hidrata desde DB; al cambiarlos hay que remount con ?f=. */
function isPressureFilter(filter: FilterId) {
  return (
    filter === "mine" ||
    filter === "unassigned" ||
    filter === "unread" ||
    filter === "awaiting" ||
    filter === "urgent" ||
    filter === "template" ||
    filter === "bot"
  );
}

function sortConversationsByCrm(
  rows: InboxConversation[],
  crmById: Record<string, PhoneFollowupChip>,
) {
  return [...rows]
    .filter((item) => Boolean(crmById[item.id]))
    .sort((a, b) => {
      const left = crmById[a.id];
      const right = crmById[b.id];
      if (Boolean(left?.overdue) !== Boolean(right?.overdue)) return left?.overdue ? -1 : 1;
      if (Boolean(left?.high) !== Boolean(right?.high)) return left?.high ? -1 : 1;
      const leftDue = left?.dueLabel || "";
      const rightDue = right?.dueLabel || "";
      if (leftDue !== rightDue) return leftDue.localeCompare(rightDue);
      return (a.lastMessageAt || "").localeCompare(b.lastMessageAt || "");
    });
}

const ctrl =
  "h-7 rounded-[6px] border border-line bg-canvas px-1.5 text-[11px] text-ink outline-none focus:border-ink";
const btn =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] border border-line bg-card px-2 text-[11px] font-semibold text-ink hover:bg-subtle disabled:opacity-50";
const btnDark =
  "inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] bg-ink px-2 text-[11px] font-semibold text-canvas disabled:opacity-50";
const btnIconDark =
  "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-ink text-[12px] font-bold text-canvas disabled:opacity-50";

/** Quién envió un mensaje saliente (bot AG-11 vs asesor humano). */
function outboundAuthor(createdBy: string): { kind: "bot" | "human" | "team"; label: string } {
  const raw = createdBy.trim();
  if (!raw) return { kind: "team", label: "Equipo" };
  if (/^bot\b/i.test(raw) || raw === "Bot Compruki") return { kind: "bot", label: "Bot" };
  const short = raw.includes("@") ? raw.split("@")[0]! : raw.split(/\s+/).filter(Boolean)[0]!;
  return { kind: "human", label: (short || raw).slice(0, 20) };
}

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
    const intervalMs = busyQueue ? 10_000 : 25_000;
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
        <aside
          className={cx(
            "elevate-1 min-h-0 flex-col overflow-hidden rounded-[12px] border border-line bg-card",
            activeId && mobilePane === "thread" ? "hidden lg:flex" : "flex",
          )}
        >
          <div className="shrink-0 space-y-1 border-b border-line p-1.5">
            <form action={openAction} className="flex items-center gap-1">
              <input
                name="phone"
                required
                placeholder="Celular"
                aria-label="Celular"
                className={cx(ctrl, "min-w-0 flex-1")}
              />
              <input type="hidden" name="contactName" value="" />
              <button
                type="submit"
                disabled={opening}
                className={btnIconDark}
                title="Abrir chat"
                aria-label="Abrir chat"
              >
                {opening ? "…" : "+"}
              </button>
            </form>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={panelQuery.trim() ? `Buscar… (${panelQuery.trim()})` : "Buscar…"}
              aria-label="Buscar conversaciones"
              title={
                panelQuery.trim()
                  ? "Busca en esta lista; la búsqueda del panel también filtra"
                  : "Buscar por nombre, celular o mensaje"
              }
              className={cx(ctrl, "w-full")}
            />
            {(
              [
                {
                  label: "Chat",
                  items: [
                    ["all", "Todos", "Todos"],
                    ["mine", "Míos", "Míos"],
                    ["unassigned", "Libres", "Sin asignar"],
                    ["unread", "Nuevos", "No leídos"],
                    ["awaiting", "Resp.", "Por responder"],
                    ["urgent", "<2h", "Ventana por cerrar (<2 h)"],
                    ["template", "Plant.", "Ventana cerrada — solo plantilla Meta"],
                    ["bot", "Bot", "Handoff bot o escalado a CRM (sin humano)"],
                  ],
                },
                {
                  label: "CRM",
                  items: [
                    ["crm", "CRM", "Con seguimiento CRM abierto"],
                    ["overdue", "Venc.", "Seguimiento CRM vencido"],
                    ["crmtoday", "Hoy", "Seguimiento CRM vence hoy"],
                    ["crmhigh", "Alta", "Seguimiento CRM prioridad alta"],
                    ["crmmine", "Míos", "Seguimiento CRM asignado a mí"],
                  ],
                },
              ] as const
            ).map((group) => (
              <div key={group.label} className="space-y-0.5">
                <p className="px-0.5 text-[9px] font-bold tracking-wide text-muted uppercase">
                  {group.label}
                </p>
                <div
                  className={cx(
                    "grid gap-0.5",
                    group.label === "Chat" ? "grid-cols-4" : "grid-cols-5",
                  )}
                  role="tablist"
                  aria-label={`Filtro ${group.label}`}
                >
                  {group.items.map(([id, label, title]) => {
                    const count = filterCounts[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={filter === id}
                        onClick={() => navigateInboxFilter(id)}
                        title={count > 0 ? `${title} (${count})` : title}
                        className={cx(
                          "flex h-7 min-w-0 flex-col items-center justify-center rounded-[5px] px-0.5 leading-none",
                          filter === id
                            ? id === "urgent" || id === "overdue"
                              ? "bg-danger text-canvas"
                              : id === "template" || id === "bot" || isCrmNavFilter(id)
                                ? "bg-warning text-canvas"
                                : "bg-ink text-canvas"
                            : id === "urgent" && count > 0
                              ? "bg-danger-tint text-danger"
                              : id === "overdue" && count > 0
                                ? "bg-danger-tint text-danger"
                                : (id === "template" || id === "bot" || isCrmNavFilter(id)) &&
                                    count > 0
                                  ? "bg-warning-tint text-warning"
                                  : "bg-subtle text-muted hover:text-ink",
                        )}
                      >
                        <span className="max-w-full truncate text-[9px] font-semibold">{label}</span>
                        {count > 0 ? (
                          <span
                            className={cx(
                              "text-[8px] font-bold tabular-nums",
                              filter === id ? "text-canvas/80" : "opacity-80",
                            )}
                          >
                            {count}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <select
              aria-label="Filtrar por etapa"
              value={stageFilter}
              onChange={(event) => setStageFilter(event.target.value as StageFilter)}
              className={cx(ctrl, "w-full")}
            >
              <option value="all">Todas las etapas</option>
              {FOLLOWUP_OPEN_STAGES.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.label}
                </option>
              ))}
            </select>
            {unreadTotal > 0 ? (
              <form action={readAction}>
                <button type="submit" disabled={markingRead} className={cx(btn, "w-full")}>
                  {markingRead ? "…" : `Leídos (${unreadTotal})`}
                </button>
              </form>
            ) : null}
          </div>

          <ul className="min-h-0 flex-1 overflow-y-auto">
            {visible.length === 0 ? (
              <li className="px-2.5 py-3 text-[11px] text-muted">
                {conversations.length === 0 ? "Sin chats." : "Nada con esa búsqueda/filtro."}
              </li>
            ) : (
              visible.map((item) => {
                const awaiting =
                  item.lastDirection === "inbound" && item.status !== "closed";
                const windowLeft =
                  awaiting && item.lastMessageAt
                    ? formatWindowLeft(item.lastMessageAt, nowTick)
                    : null;
                const crmChip = crmById[item.id];
                return (
                  <li key={item.id} className="border-b border-line/80 last:border-0">
                      <button
                        type="button"
                        title={
                          !item.assignedTo
                            ? "Abrir y asignarme si está libre"
                            : "Abrir conversación"
                        }
                        onClick={() => openConversation(item.id, { claimIfFree: true })}
                        className={cx(
                          "w-full border-l-2 px-2.5 py-1.5 text-left hover:bg-subtle",
                          item.id === activeId
                            ? "border-l-accent bg-accent-tint/45"
                            : awaiting
                              ? windowLeft?.urgent
                                ? "border-l-danger bg-danger-tint/30"
                                : "border-l-warning bg-warning-tint/40"
                              : "border-l-transparent",
                        )}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-[13px] font-semibold text-ink">
                            {item.contactName || item.phone}
                          </span>
                          <span className="flex shrink-0 items-center gap-1">
                            {item.botQueue ? (
                              <span
                                className="rounded-[4px] bg-warning-tint px-1 text-[9px] font-bold text-warning"
                                title={
                                  item.botQueue === "escalated"
                                    ? "Bot escaló a CRM — tomar chat"
                                    : "Bot en handoff — tomar chat"
                                }
                              >
                                {item.botQueue === "escalated" ? "Escalado" : "Handoff"}
                              </span>
                            ) : null}
                            {crmChip ? (
                              <span
                                className={cx(
                                  "rounded-[4px] px-1 text-[9px] font-bold",
                                  crmChip.overdue
                                    ? "bg-danger-tint text-danger"
                                    : crmChip.high
                                      ? "bg-warning-tint text-warning"
                                      : "bg-subtle text-muted",
                                )}
                                title={[
                                  "CRM",
                                  crmChip.stageLabel,
                                  crmChip.dueLabel,
                                  crmChip.high ? "alta" : "",
                                  crmChip.orderNumber,
                                  crmChip.openCount > 1 ? `+${crmChip.openCount - 1}` : "",
                                ]
                                  .filter(Boolean)
                                  .join(" · ")}
                              >
                                {crmChip.overdue
                                  ? "vencido"
                                  : crmChip.dueToday
                                    ? "hoy"
                                    : crmChip.high
                                      ? "alta"
                                      : "CRM"}
                              </span>
                            ) : null}
                            {awaiting && item.id !== activeId ? (
                              <span
                                className={cx(
                                  "rounded-[4px] px-1 text-[9px] font-bold",
                                  windowLeft?.urgent
                                    ? "bg-danger-tint text-danger"
                                    : "bg-warning-tint text-warning",
                                )}
                                title={
                                  windowLeft
                                    ? `Ventana 24 h: ${windowLeft.label}`
                                    : "Por responder"
                                }
                              >
                                {windowLeft ? windowLeft.label : "Resp."}
                              </span>
                            ) : null}
                            {item.unreadCount > 0 ? (
                              <span className="rounded-full bg-accent px-1 text-[10px] font-bold text-primary-dark">
                                {item.unreadCount}
                              </span>
                            ) : null}
                            {item.lastMessageAt ? (
                              <span
                                className="text-[9px] font-semibold text-muted tabular-nums"
                                title={item.lastMessageAt}
                              >
                                {formatRelativeShort(item.lastMessageAt, nowTick)}
                              </span>
                            ) : null}
                          </span>
                        </div>
                        <p
                          className="truncate text-[11px] leading-4 text-muted"
                          title={
                            crmChip?.note?.trim()
                              ? `CRM: ${crmChip.note.trim()}`
                              : item.lastMessagePreview ||
                                (crmChip ? "CRM · sin chat reciente" : undefined)
                          }
                        >
                          {crmChip?.note?.trim()
                            ? crmChip.note.trim()
                            : item.lastMessagePreview ||
                              (crmChip ? "CRM · sin chat reciente" : "—")}
                        </p>
                        <p className="truncate text-[9px] font-semibold tracking-wide text-muted uppercase">
                          {followupStageLabel(item.pipelineStage)} · {assigneeName(item.assignedTo)}
                          {crmChip ? ` · ${crmChip.stageLabel}` : ""}
                          {crmChip?.dueLabel ? ` · ${crmChip.dueLabel}` : ""}
                        </p>
                      </button>
                  </li>
                );
              })
            )}
          </ul>
        </aside>

        <section
          className={cx(
            "elevate-1 min-h-0 flex-col overflow-hidden rounded-[12px] border border-line bg-card",
            !activeId || mobilePane === "list" ? "hidden lg:flex" : "flex",
          )}
        >
          {!active ? (
            <p className="m-auto px-4 text-sm text-muted">Elige un chat.</p>
          ) : (
            <>
              <header className="shrink-0 space-y-1 border-b border-line px-2 py-1.5">
                <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-x-auto">
                  <button
                    type="button"
                    className={cx(btn, "lg:hidden")}
                    title="Volver a la lista"
                    aria-label="Volver a la lista"
                    onClick={() => setMobilePane("list")}
                  >
                    ←
                  </button>
                  <form
                    action={renameAction}
                    className="flex shrink-0 items-center"
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                        event.currentTarget.requestSubmit();
                      }
                    }}
                  >
                    <input type="hidden" name="conversationId" value={active.id} />
                    <input
                      name="contactName"
                      defaultValue={active.contactName}
                      key={`${active.id}-name-${active.contactName}`}
                      placeholder="Nombre"
                      aria-label="Nombre del contacto"
                      maxLength={80}
                      disabled={renaming}
                      className={cx(ctrl, "w-[9rem] font-semibold")}
                    />
                  </form>
                  <button
                    type="button"
                    onClick={() => void copyActivePhone()}
                    title="Copiar celular"
                    className="shrink-0 text-[11px] text-muted tabular-nums hover:text-ink hover:underline"
                  >
                    {active.phone}
                  </button>
                  {phoneCopied ? (
                    <span className="shrink-0 text-[10px] font-semibold text-success">Copiado</span>
                  ) : null}
                  <form
                    action={assignAction}
                    className="flex shrink-0 items-center gap-1"
                    onSubmit={(event) => {
                      const next = String(new FormData(event.currentTarget).get("assignedTo") || "");
                      if (!active.assignedTo || active.assignedTo === next) return;
                      const owner = assigneeName(active.assignedTo);
                      const openCount = activeFollowup?.openCount ?? 0;
                      const ok = window.confirm(
                        openCount > 1
                          ? `¿Cambiar responsable de ${owner}? Hay ${openCount} seguimientos abiertos: solo se mueven los libres o de ${owner}.`
                          : `¿Cambiar responsable de ${owner}? En CRM solo se mueven seguimientos libres o de ${owner}.`,
                      );
                      if (!ok) event.preventDefault();
                    }}
                  >
                    <input type="hidden" name="conversationId" value={active.id} />
                    <select
                      name="assignedTo"
                      defaultValue={active.assignedTo}
                      key={`${active.id}-a-${active.assignedTo}`}
                      aria-label="Responsable del chat"
                      title="Responsable del chat (CRM: libres o del dueño anterior)"
                      disabled={assigning}
                      className={cx(ctrl, "max-w-[9.5rem]")}
                      onChange={(event) => event.currentTarget.form?.requestSubmit()}
                    >
                      <option value="">Sin asignar</option>
                      {assignees.map((person) => (
                        <option key={person.userId} value={person.userId}>
                          {person.name || person.email}
                          {person.userId === actorUserId ? " (tú)" : ""}
                        </option>
                      ))}
                    </select>
                  </form>
                  {active.assignedTo !== actorUserId ? (
                    <form
                      action={assignAction}
                      className="shrink-0"
                      onSubmit={(event) => {
                        if (!active.assignedTo) return;
                        const owner = assigneeName(active.assignedTo);
                        const openCount = activeFollowup?.openCount ?? 0;
                        const ok = window.confirm(
                          openCount > 1
                            ? `¿Tomar este chat de ${owner}? Hay ${openCount} seguimientos abiertos: solo se mueven los libres o de ${owner}.`
                            : `¿Tomar este chat de ${owner}? En CRM solo se mueven seguimientos libres o de ${owner}.`,
                        );
                        if (!ok) event.preventDefault();
                      }}
                    >
                      <input type="hidden" name="conversationId" value={active.id} />
                      <input type="hidden" name="assignedTo" value={actorUserId} />
                      <button
                        type="submit"
                        disabled={assigning}
                        className={btnDark}
                        title="Asignarme este chat; CRM solo libres o del dueño anterior"
                      >
                        Mío
                      </button>
                    </form>
                  ) : null}
                  {active.botQueue ? (
                    <form action={takeOverAction} className="shrink-0">
                      <input type="hidden" name="conversationId" value={active.id} />
                      <input type="hidden" name="filter" value={filter} />
                      <button
                        type="submit"
                        disabled={takingOver}
                        className={btnDark}
                        title="Pausa el bot sin enviar mensaje y te asigna el chat"
                      >
                        {takingOver ? "…" : "Tomar bot"}
                      </button>
                    </form>
                  ) : null}
                  <form
                    action={stageAction}
                    className="flex shrink-0 items-center gap-1"
                    onSubmit={(event) => {
                      // Con seguimiento abierto la etapa va oculta (solo status): el server no toca CRM.
                      if (activeFollowup) return;
                      const nextStage = String(new FormData(event.currentTarget).get("stage") || "");
                      if (!nextStage || nextStage === active.pipelineStage) return;
                      const crmOpen = crmById[active.id]?.openCount ?? 0;
                      if (crmOpen <= 1) return;
                      const from = followupStageLabel(active.pipelineStage);
                      const ok = window.confirm(
                        `¿Cambiar etapa de ${from}? Hay ${crmOpen} seguimientos abiertos: solo se actualizan los que estaban en ${from}.`,
                      );
                      if (!ok) event.preventDefault();
                    }}
                  >
                    <input type="hidden" name="conversationId" value={active.id} />
                    {!activeFollowup ? (
                      <select
                        name="stage"
                        defaultValue={active.pipelineStage}
                        key={`${active.id}-s-${active.pipelineStage}`}
                        aria-label="Etapa"
                        title="Etapa del chat (CRM: solo la misma etapa anterior)"
                        disabled={staging}
                        className={cx(ctrl, "w-[6rem]")}
                        onChange={(event) => event.currentTarget.form?.requestSubmit()}
                      >
                        {FOLLOWUP_OPEN_STAGES.map((stage) => (
                          <option key={stage.id} value={stage.id}>
                            {stage.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input type="hidden" name="stage" value={active.pipelineStage} />
                    )}
                    <select
                      name="status"
                      defaultValue={active.status}
                      key={`${active.id}-st-${active.status}`}
                      aria-label="Estado"
                      title="Estado del chat"
                      disabled={staging}
                      className={cx(ctrl, "w-[5.2rem]")}
                      onChange={(event) => event.currentTarget.form?.requestSubmit()}
                    >
                      <option value="open">Abierta</option>
                      <option value="pending">Pendiente</option>
                      <option value="closed">Cerrada</option>
                    </select>
                  </form>
                  {(assigning || staging || renaming) && (
                    <span className="shrink-0 text-[10px] text-muted">Guardando…</span>
                  )}
                  <div className="ml-auto flex shrink-0 items-center gap-2 pl-1">
                    <Link
                      href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
                      className="text-[11px] font-semibold text-accent-strong hover:underline"
                      title="Ver pedidos de este celular"
                    >
                      Pedidos
                    </Link>
                    <Link
                      href={`/panel/clientes?q=${encodeURIComponent(active.phone)}#contactos`}
                      className="text-[11px] font-semibold text-accent-strong hover:underline"
                      title="Ver contacto en CRM"
                    >
                      CRM
                    </Link>
                  </div>
                </div>

                {!activeFollowup ? (
                  <details className="rounded-[6px] border border-line/80 bg-subtle/40 px-1.5 py-1">
                    <summary className="cursor-pointer text-[11px] font-semibold text-ink">
                      + Seguimiento CRM
                      <span className="ml-1 font-normal text-muted">(T = hoy · N = mañana)</span>
                    </summary>
                    <form action={followAction} className="mt-1 flex min-w-0 flex-wrap items-center gap-1">
                      <input type="hidden" name="conversationId" value={active.id} />
                      <input type="hidden" name="assignSelf" value="1" />
                      <input
                        name="note"
                        placeholder="Nota…"
                        aria-label="Nota para seguimiento"
                        maxLength={400}
                        className={cx(ctrl, "min-w-[8rem] flex-1")}
                      />
                      <select
                        name="priority"
                        defaultValue="normal"
                        aria-label="Prioridad del seguimiento"
                        title="Prioridad"
                        disabled={following}
                        className={cx(ctrl, "w-[5.2rem]")}
                      >
                        <option value="low">Baja</option>
                        <option value="normal">Normal</option>
                        <option value="high">Alta</option>
                      </select>
                      <input
                        type="date"
                        name="dueAt"
                        aria-label="Vence"
                        title="Fecha de vencimiento"
                        disabled={following}
                        className={cx(ctrl, "w-[8.2rem]")}
                      />
                      <button
                        type="submit"
                        disabled={following}
                        className={btnDark}
                        title="Crear seguimiento (te asigna a ti)"
                      >
                        {following ? "…" : "Crear"}
                      </button>
                    </form>
                  </details>
                ) : null}
              </header>

              <div className="shrink-0 border-b border-line px-2 py-1.5 text-[11px] leading-4">
                {!contextReady ? (
                  <p className="text-muted">…</p>
                ) : activeFollowup ? (
                  <div className="space-y-1.5 rounded-[8px] border border-line bg-subtle/40 px-2 py-1.5">
                    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                      <span className="shrink-0 rounded-[4px] bg-card px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-muted uppercase">
                        CRM
                        {openFollowups.length > 1
                          ? ` ${Math.max(1, openFollowups.findIndex((item) => item.id === activeFollowup.id) + 1)}/${openFollowups.length}`
                          : ""}
                      </span>
                      <form
                        action={crmStageAction}
                        className="flex shrink-0 items-center gap-1"
                        onSubmit={() => {
                          crmTriageAdvanceIntentRef.current = false;
                        }}
                      >
                        <input type="hidden" name="conversationId" value={active?.id || ""} />
                        <input type="hidden" name="followupId" value={activeFollowup.id} />
                        <select
                          name="stage"
                          defaultValue={activeFollowup.stage}
                          key={`${activeFollowup.id}-stage-${activeFollowup.stage}`}
                          aria-label="Etapa CRM"
                          title="Etapa del seguimiento (sincroniza chat)"
                          disabled={movingCrmStage}
                          className={cx(ctrl, "w-[6.8rem]")}
                          onChange={(event) => event.currentTarget.form?.requestSubmit()}
                        >
                          {FOLLOWUP_OPEN_STAGES.map((stage) => (
                            <option key={stage.id} value={stage.id}>
                              {stage.label}
                            </option>
                          ))}
                        </select>
                        {(() => {
                          const nextStage = forwardFollowupStage(activeFollowup.stage);
                          if (!nextStage) return null;
                          return (
                            <button
                              type="button"
                              className={btn}
                              title={`Avanzar a ${followupStageLabel(nextStage)} (tecla S)`}
                              disabled={movingCrmStage}
                              onClick={() => advanceActiveCrmStage(nextStage)}
                            >
                              → {followupStageLabel(nextStage)}
                            </button>
                          );
                        })()}
                      </form>
                      <form
                        action={crmNoteAction}
                        className="min-w-0 flex-1 basis-[8rem]"
                        onBlur={(event) => {
                          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                            event.currentTarget.requestSubmit();
                          }
                        }}
                      >
                        <input type="hidden" name="conversationId" value={active?.id || ""} />
                        <input type="hidden" name="followupId" value={activeFollowup.id} />
                        <input
                          name="note"
                          defaultValue={
                            /^(seguimiento whatsapp|mensaje entrante por whatsapp|hola|hols)[\s!.?]*$/i.test(
                              activeFollowup.note.trim(),
                            )
                              ? ""
                              : activeFollowup.note
                          }
                          key={`${activeFollowup.id}-note-${activeFollowup.note}`}
                          maxLength={400}
                          placeholder="Nota…"
                          aria-label="Nota del seguimiento"
                          title="Nota del seguimiento. Enter o salir para guardar."
                          disabled={savingCrmNote}
                          className={cx(ctrl, "w-full max-w-[12rem]")}
                          onKeyDown={(event) => {
                            if (event.key !== "Enter") return;
                            event.preventDefault();
                            event.currentTarget.form?.requestSubmit();
                          }}
                        />
                      </form>
                      <form
                        action={resolveFollowAction}
                        className="ml-auto flex shrink-0 items-center gap-1"
                      >
                        <input type="hidden" name="conversationId" value={active?.id || ""} />
                        <input type="hidden" name="followupId" value={activeFollowup.id} />
                        <button
                          type="submit"
                          name="status"
                          value="done"
                          disabled={resolvingFollow}
                          className={btnDark}
                          title="Marcar hecho (tecla H)"
                        >
                          {resolvingFollow ? "…" : "Hecho"}
                        </button>
                        <button
                          type="submit"
                          name="status"
                          value="dismissed"
                          disabled={resolvingFollow}
                          className={btn}
                          title="Descartar (tecla D)"
                          aria-label="Descartar seguimiento"
                        >
                          ×
                        </button>
                      </form>
                    </div>
                    <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-muted">
                      <form
                        action={crmMetaAction}
                        className="flex min-w-0 flex-wrap items-center gap-1"
                        onSubmit={() => {
                          crmTriageAdvanceIntentRef.current = false;
                        }}
                      >
                        <input type="hidden" name="conversationId" value={active?.id || ""} />
                        <input type="hidden" name="followupId" value={activeFollowup.id} />
                        <select
                          name="assignedTo"
                          defaultValue={activeFollowup.assignedTo}
                          key={`${activeFollowup.id}-asg-${activeFollowup.assignedTo || "none"}`}
                          aria-label="Responsable CRM"
                          title="Responsable del seguimiento"
                          disabled={savingCrmMeta}
                          className={cx(ctrl, "max-w-[7.5rem]")}
                          onChange={(event) => event.currentTarget.form?.requestSubmit()}
                        >
                          <option value="">Libre</option>
                          {assignees.map((person) => (
                            <option key={person.userId} value={person.userId}>
                              {person.name || person.email}
                            </option>
                          ))}
                        </select>
                        <select
                          name="priority"
                          defaultValue={activeFollowup.priority}
                          key={`${activeFollowup.id}-pri-${activeFollowup.priority}`}
                          aria-label="Prioridad CRM"
                          title="Prioridad (P = alta)"
                          disabled={savingCrmMeta}
                          className={cx(ctrl, "w-[4.8rem]")}
                          onChange={(event) => event.currentTarget.form?.requestSubmit()}
                        >
                          <option value="low">Baja</option>
                          <option value="normal">Normal</option>
                          <option value="high">Alta</option>
                        </select>
                        <select
                          name="duePreset"
                          defaultValue=""
                          key={`${activeFollowup.id}-preset-${activeFollowup.dueAt || "none"}`}
                          aria-label="Vencimiento"
                          title={
                            activeFollowup.overdue
                              ? `Vencido (${activeFollowup.dueLabel}) · T hoy · M mañana · C sin fecha`
                              : activeFollowup.dueLabel
                                ? `Vence ${activeFollowup.dueLabel} · T hoy · M mañana · C sin fecha`
                                : "Sin fecha · T hoy · M mañana · C limpiar"
                          }
                          disabled={savingCrmMeta}
                          className={cx(
                            ctrl,
                            "w-[6.5rem]",
                            activeFollowup.overdue ? "border-danger text-danger" : "",
                          )}
                          onChange={(event) => {
                            if (!event.currentTarget.value) return;
                            event.currentTarget.form?.requestSubmit();
                          }}
                        >
                          <option value="">
                            {activeFollowup.dueLabel
                              ? activeFollowup.overdue
                                ? `Venc. ${activeFollowup.dueLabel}`
                                : activeFollowup.dueLabel
                              : "Vence…"}
                          </option>
                          <option value="today">Hoy</option>
                          <option value="tomorrow">Mañana</option>
                          <option value="plus2">+2 días</option>
                          <option value="plus7">+7 días</option>
                          <option value="clear">Sin fecha</option>
                        </select>
                        <input
                          type="date"
                          name="dueAt"
                          defaultValue={activeFollowup.dueAt || ""}
                          key={`${activeFollowup.id}-due-${activeFollowup.dueAt || "none"}`}
                          aria-label="Fecha exacta"
                          title="Fecha exacta de vencimiento"
                          disabled={savingCrmMeta}
                          className={cx(
                            ctrl,
                            "w-[7.5rem]",
                            activeFollowup.overdue ? "border-danger text-danger" : "",
                          )}
                          onChange={(event) => event.currentTarget.form?.requestSubmit()}
                        />
                      </form>
                      {openFollowups.length > 1 ? (
                        <button
                          type="button"
                          className={btn}
                          title="Siguiente seguimiento de este celular"
                          onClick={cycleCrmFollowup}
                        >
                          Siguiente
                        </button>
                      ) : null}
                      {shownOrders.length > 0 ? (
                        <span className="ml-auto flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
                          {shownOrders.map((order) => (
                            <Link
                              key={order.number}
                              href={orderFocusHref(order.number)}
                              className="inline-flex min-w-0 items-baseline gap-1 truncate text-ink hover:underline"
                              title={`${order.number} · ${order.statusLabel} · ${order.totalLabel}`}
                            >
                              <span className="font-semibold">{order.number}</span>
                              <span className="truncate text-muted">{order.statusLabel}</span>
                              <span className="shrink-0 tabular-nums text-muted">
                                {order.totalLabel}
                              </span>
                            </Link>
                          ))}
                          {extraOrders > 0 ? (
                            <Link
                              href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
                              className="shrink-0 font-semibold text-muted hover:text-ink hover:underline"
                              title="Ver más pedidos"
                            >
                              +{extraOrders}
                            </Link>
                          ) : null}
                        </span>
                      ) : null}
                    </div>
                  </div>
                ) : (
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    {shownOrders.length === 0 ? (
                      <span className="text-muted">Sin pedidos</span>
                    ) : (
                      shownOrders.map((order) => (
                        <Link
                          key={order.number}
                          href={orderFocusHref(order.number)}
                          className="inline-flex min-w-0 items-baseline gap-1 truncate text-ink hover:underline"
                          title={`${order.number} · ${order.statusLabel} · ${order.totalLabel}`}
                        >
                          <span className="font-semibold">{order.number}</span>
                          <span className="truncate text-muted">{order.statusLabel}</span>
                          <span className="shrink-0 tabular-nums text-muted">{order.totalLabel}</span>
                        </Link>
                      ))
                    )}
                    {extraOrders > 0 ? (
                      <Link
                        href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
                        className="shrink-0 font-semibold text-muted hover:text-ink hover:underline"
                      >
                        +{extraOrders}
                      </Link>
                    ) : null}
                    <span className="text-muted">·</span>
                    <span className="text-muted">Sin CRM</span>
                    <button
                      type="button"
                      className="font-semibold text-ink underline-offset-2 hover:underline"
                      title="Crear seguimiento para hoy (tecla T)"
                      disabled={following}
                      onClick={createCrmHoy}
                    >
                      {following ? "…" : "Hoy"}
                    </button>
                    <button
                      type="button"
                      className="font-semibold text-ink underline-offset-2 hover:underline"
                      title="Crear seguimiento para mañana (tecla N)"
                      disabled={following}
                      onClick={createCrmTomorrow}
                    >
                      {following ? "…" : "Mañana"}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1 border-b border-line px-2 py-1">
                <input
                  value={threadQuery}
                  onChange={(event) => setThreadQuery(event.target.value)}
                  placeholder="Buscar en este hilo…"
                  aria-label="Buscar en este hilo"
                  className={cx(ctrl, "min-w-0 flex-1")}
                />
                {threadQuery.trim() ? (
                  <span className="shrink-0 text-[10px] tabular-nums text-muted">
                    {threadMessages.length}/{messages.length}
                  </span>
                ) : null}
              </div>

              <div
                ref={threadRef}
                className="min-h-0 flex-1 space-y-1.5 overflow-y-auto bg-canvas/40 px-2.5 py-2.5"
              >
                {failedCount > 0 ? (
                  <button
                    type="button"
                    className="text-[11px] font-semibold text-muted hover:text-ink"
                    onClick={() => setShowFailed((value) => !value)}
                  >
                    {showFailed
                      ? "Ocultar mensajes fallidos"
                      : `Mostrar ${failedCount} fallido(s)`}
                  </button>
                ) : null}
                {threadMessages.length === 0 ? (
                  <p className="text-xs text-muted">
                    {threadQuery.trim()
                      ? "Nada coincide en este hilo."
                      : messages.length > 0
                        ? "Solo hay fallidos ocultos. Muestra fallidos o envía una plantilla."
                        : "Sin mensajes. Escribe abajo o manda una plantilla."}
                  </p>
                ) : (
                  threadMessages.map((msg) => {
                    const failed = msg.direction === "outbound" && msg.deliveryStatus === "failed";
                    const author =
                      msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;
                    const mark = deliveryMark(
                      msg.deliveryStatus,
                      msg.direction === "outbound",
                      msg.deliveryDetail,
                    );
                    const mediaLabel = inboxMediaLabel(msg.messageType);
                    const copied = copiedMsgId === msg.id;
                    const bubble = (
                      <button
                        type="button"
                        className={cx(
                          "block w-full max-w-[min(88%,26rem)] rounded-[10px] px-2.5 py-1.5 text-left text-[13px] leading-snug",
                          msg.direction === "outbound"
                            ? failed
                              ? "bg-[#7f1d1d] text-on-dark"
                              : author?.kind === "bot"
                                ? "bg-ink text-canvas"
                                : "bg-primary text-on-dark"
                            : "bg-card text-ink shadow-[0_0_0_1px_var(--color-line)]",
                        )}
                        title={copied ? "Copiado" : "Clic para copiar"}
                        onClick={() => void copyMessageBody(msg.id, msg.body)}
                      >
                        {author ? (
                          <p
                            className={cx(
                              "mb-0.5 text-[9px] font-bold tracking-wide uppercase",
                              failed ? "text-on-dark/70" : "text-canvas/70",
                            )}
                            title={
                              author.kind === "bot"
                                ? "Respuesta automática del bot"
                                : author.kind === "human"
                                  ? `Enviado por ${msg.createdBy.trim()}`
                                  : "Enviado desde el panel"
                            }
                          >
                            {author.kind === "bot"
                              ? "Bot"
                              : author.kind === "human"
                                ? `Humano · ${author.label}`
                                : "Equipo"}
                          </p>
                        ) : null}
                        {mediaLabel ? (
                          <p
                            className={cx(
                              "mb-0.5 text-[10px] font-bold tracking-wide uppercase",
                              msg.direction === "outbound"
                                ? author?.kind === "bot"
                                  ? "text-canvas/65"
                                  : "text-on-dark/70"
                                : "text-muted",
                            )}
                          >
                            {mediaLabel}
                          </p>
                        ) : null}
                        {msg.mediaId &&
                        (msg.messageType === "image" || msg.messageType === "sticker") ? (
                          brokenMediaIds[msg.id] ? (
                            <p
                              className={cx(
                                "mb-1 text-[11px]",
                                msg.direction === "outbound" ? "text-on-dark/70" : "text-muted",
                              )}
                            >
                              Media no disponible (Meta lo borra ~7 días si no se abrió antes).
                            </p>
                          ) : (
                            // Proxy autenticado (cache local + Meta); next/image no aplica aquí.
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={`/panel/inbox/media/${msg.id}`}
                              alt={msg.body || mediaLabel || "Media"}
                              className="mb-1 max-h-56 w-full cursor-zoom-in rounded-[8px] object-contain bg-black/10"
                              loading="lazy"
                              title="Abrir tamaño completo"
                              onClick={(event) => {
                                event.stopPropagation();
                                window.open(`/panel/inbox/media/${msg.id}`, "_blank", "noopener,noreferrer");
                              }}
                              onError={() =>
                                setBrokenMediaIds((prev) => ({ ...prev, [msg.id]: true }))
                              }
                            />
                          )
                        ) : null}
                        {msg.mediaId && msg.messageType === "audio" ? (
                          <audio
                            controls
                            preload="none"
                            className="mb-1 w-full"
                            src={`/panel/inbox/media/${msg.id}`}
                            onClick={(event) => event.stopPropagation()}
                          >
                            Audio
                          </audio>
                        ) : null}
                        {msg.mediaId && msg.messageType === "video" ? (
                          <video
                            controls
                            preload="none"
                            className="mb-1 max-h-56 w-full rounded-[8px] bg-black/10"
                            src={`/panel/inbox/media/${msg.id}`}
                            onClick={(event) => event.stopPropagation()}
                          >
                            Video
                          </video>
                        ) : null}
                        {msg.mediaId && msg.messageType === "document" ? (
                          <a
                            href={`/panel/inbox/media/${msg.id}`}
                            target="_blank"
                            rel="noreferrer"
                            className={cx(
                              "mb-1 inline-flex text-[11px] font-semibold underline",
                              msg.direction === "outbound" ? "text-on-dark/90" : "text-accent-strong",
                            )}
                            onClick={(event) => event.stopPropagation()}
                          >
                            Abrir archivo
                          </a>
                        ) : null}
                        <p className="whitespace-pre-wrap">{msg.body}</p>
                        {failed && msg.deliveryDetail ? (
                          <p className="mt-1 text-[11px] leading-4 text-[#fecaca]">{msg.deliveryDetail}</p>
                        ) : null}
                        <p
                          className={cx(
                            "mt-0.5 flex items-center gap-1 text-[9px]",
                            msg.direction === "outbound"
                              ? author?.kind === "bot"
                                ? "justify-end text-canvas/60"
                                : "justify-end text-on-dark/65"
                              : "text-muted",
                          )}
                        >
                          <span>
                            {copied
                              ? "Copiado"
                              : new Date(msg.createdAt).toLocaleString("es-CO", {
                                  day: "2-digit",
                                  month: "2-digit",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                          </span>
                          {!copied && mark ? (
                            <span
                              className={cx("font-semibold tracking-tight", mark.className)}
                              title={mark.title}
                            >
                              {mark.text}
                            </span>
                          ) : null}
                        </p>
                      </button>
                    );
                    if (!failed) {
                      return (
                        <div
                          key={msg.id}
                          className={cx(
                            "max-w-[min(88%,26rem)]",
                            msg.direction === "outbound" ? "ml-auto" : "mr-auto",
                          )}
                        >
                          {bubble}
                        </div>
                      );
                    }
                    return (
                      <div key={msg.id} className="ml-auto flex max-w-[min(88%,26rem)] flex-col items-end gap-1">
                        {bubble}
                        {withinCustomerWindow && msg.body.trim() ? (
                          <button
                            type="button"
                            className={btn}
                            title="Poner el texto fallido en el composer para reenviar"
                            onClick={() => {
                              setDraft(msg.body);
                              window.requestAnimationFrame(() => {
                                composerRef.current?.focus({ preventScroll: true });
                              });
                            }}
                          >
                            Reenviar
                          </button>
                        ) : (
                          <p className="text-[10px] text-muted">
                            Ventana cerrada: usa plantilla Meta para reintentar.
                          </p>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <footer className="shrink-0 border-t border-line bg-card px-2.5 py-2">
                {!withinCustomerWindow ? (
                  <p className="mb-1.5 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] leading-4 text-warning">
                    Fuera de ventana 24 h (o aún no te escribió). El texto libre no llega: abre{" "}
                    <span className="font-semibold">Plantilla Meta</span> abajo
                    {businessPhoneLabel
                      ? ` o pídele un hola al ${businessPhoneLabel}.`
                      : " o pídele un hola a tu WhatsApp Business."}
                  </p>
                ) : (
                  <p
                    className={cx(
                      "mb-1.5 rounded-[8px] px-2 py-1.5 text-[11px] leading-4",
                      customerWindow.urgent
                        ? "bg-warning-tint text-warning"
                        : "bg-success-tint text-success",
                    )}
                  >
                    Ventana abierta · quedan{" "}
                    <span className="font-semibold tabular-nums">{customerWindow.leftLabel}</span>
                    {customerWindow.urgent
                      ? " — responde pronto o usa plantilla."
                      : ": texto libre o respuestas rápidas."}
                  </p>
                )}
                <form action={sendAction} className="flex flex-col gap-1.5">
                  <input type="hidden" name="conversationId" value={active.id} />
                  {withinCustomerWindow ? (
                    <div className="flex min-w-0 flex-wrap items-center gap-1">
                      <button
                        type="button"
                        disabled={drafting}
                        className={btn}
                        title="AG-07: arma un borrador (IA o plantilla). No envía solo."
                        onClick={() => {
                          maybeSignalTyping();
                          const fd = new FormData();
                          fd.set("conversationId", active.id);
                          startTransition(() => {
                            draftAction(fd);
                          });
                        }}
                      >
                        {drafting ? "…" : "Borrador AG-07"}
                      </button>
                      {shownOrders[0] ? (
                        <button
                          type="button"
                          className={btn}
                          title={orderStatusQuickReply(shownOrders[0], active.contactName || "")}
                          onClick={() => {
                            setDraft(orderStatusQuickReply(shownOrders[0]!, active.contactName || ""));
                            maybeSignalTyping();
                          }}
                        >
                          Estado pedido
                        </button>
                      ) : null}
                      <select
                        value={quickCategory}
                        aria-label="Categoría de respuesta rápida"
                        title="Filtrar respuestas por categoría"
                        className={cx(ctrl, "w-[7.5rem]")}
                        onChange={(event) => {
                          setQuickCategory(event.target.value as QuickReplyCategory | "");
                          setQuickReplyId("");
                        }}
                      >
                        <option value="">Categoría…</option>
                        {QUICK_REPLY_CATEGORIES.filter((cat) =>
                          quickReplies.some((item) => item.category === cat.id),
                        ).map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                      <select
                        value={quickReplyId}
                        aria-label="Respuesta rápida"
                        title="Elige una respuesta para pegarla en el mensaje"
                        disabled={!quickCategory}
                        className={cx(ctrl, "min-w-0 flex-1 basis-[10rem]")}
                        onChange={(event) => {
                          const id = event.target.value;
                          setQuickReplyId(id);
                          const item = quickReplies.find((row) => row.id === id);
                          if (!item) return;
                          setDraft(fillInboxQuickReply(item.text, active.contactName || ""));
                          maybeSignalTyping();
                        }}
                      >
                        <option value="">
                          {quickCategory ? "Respuesta…" : "Elige categoría"}
                        </option>
                        {quickReplies
                          .filter((item) => !quickCategory || item.category === quickCategory)
                          .map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.label}
                            </option>
                          ))}
                      </select>
                    </div>
                  ) : null}
                  <div className="flex items-stretch gap-1.5">
                    <textarea
                      key={`body-${active.id}-${composerKey}`}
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
                  {sendState.error ? (
                    <p className="text-[11px] leading-4 text-danger">{sendState.error}</p>
                  ) : null}
                  {sendState.ok ? (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="text-[11px] leading-4 text-success">{sendState.ok}</p>
                      {!activeFollowup ? (
                        <>
                          <button
                            type="button"
                            className={btn}
                            title="Crear seguimiento CRM para hoy y asignártelo (tecla T)"
                            disabled={following}
                            onClick={createCrmHoy}
                          >
                            {following ? "…" : "CRM hoy"}
                          </button>
                          <button
                            type="button"
                            className={btn}
                            title="Crear seguimiento CRM para mañana y asignártelo (tecla N)"
                            disabled={following}
                            onClick={createCrmTomorrow}
                          >
                            {following ? "…" : "CRM mañana"}
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className={btnDark}
                            title="Marcar seguimiento hecho (tecla H)"
                            disabled={resolvingFollow}
                            onClick={() => {
                              if (!active?.id || !activeFollowup || resolvingFollow) return;
                              const fd = new FormData();
                              fd.set("conversationId", active.id);
                              fd.set("followupId", activeFollowup.id);
                              fd.set("status", "done");
                              startTransition(() => {
                                resolveFollowAction(fd);
                              });
                            }}
                          >
                            {resolvingFollow ? "…" : "Hecho"}
                          </button>
                          {(() => {
                            const nextStage = forwardFollowupStage(activeFollowup.stage);
                            if (!nextStage) return null;
                            return (
                              <button
                                type="button"
                                className={btn}
                                title={`Avanzar a ${followupStageLabel(nextStage)} (tecla S)`}
                                disabled={movingCrmStage}
                                onClick={() => advanceActiveCrmStage(nextStage)}
                              >
                                {movingCrmStage ? "…" : `→ ${followupStageLabel(nextStage)}`}
                              </button>
                            );
                          })()}
                          <button
                            type="button"
                            className={btn}
                            title="Posponer a mañana (tecla M)"
                            disabled={savingCrmMeta}
                            onClick={() => snoozeActiveCrm("tomorrow")}
                          >
                            {savingCrmMeta ? "…" : "Mañana"}
                          </button>
                          <button
                            type="button"
                            className={btn}
                            title="Posponer 2 días"
                            disabled={savingCrmMeta}
                            onClick={() => snoozeActiveCrm("plus2")}
                          >
                            {savingCrmMeta ? "…" : "+2d"}
                          </button>
                          <button
                            type="button"
                            className={btn}
                            title="Posponer 7 días"
                            disabled={savingCrmMeta}
                            onClick={() => snoozeActiveCrm("plus7")}
                          >
                            {savingCrmMeta ? "…" : "+7d"}
                          </button>
                          <button
                            type="button"
                            className={btn}
                            title="Marcar prioridad alta (tecla P)"
                            disabled={savingCrmMeta || activeFollowup.high}
                            onClick={markActiveCrmHigh}
                          >
                            {savingCrmMeta ? "…" : "Alta"}
                          </button>
                          {activeFollowup.dueAt ? (
                            <button
                              type="button"
                              className={btn}
                              title="Quitar fecha de vencimiento (tecla C)"
                              disabled={savingCrmMeta}
                              onClick={() => snoozeActiveCrm("clear")}
                            >
                              {savingCrmMeta ? "…" : "Sin fecha"}
                            </button>
                          ) : null}
                        </>
                      )}
                      {nextReply && nextReply.id !== activeId ? (
                        <button
                          type="button"
                          className={btnDark}
                          title={
                            filter === "overdue"
                              ? "Siguiente CRM vencido (tecla ])"
                              : filter === "crmtoday"
                                ? "Siguiente CRM de hoy (tecla ])"
                                : filter === "crmhigh"
                                  ? "Siguiente CRM alta (tecla ])"
                                  : filter === "crmmine"
                                    ? "Siguiente CRM mío (tecla ])"
                                    : navIsCrm
                                      ? "Siguiente seguimiento CRM (tecla ])"
                                      : "Abrir el siguiente de la cola (tecla ])"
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
                                    : "Sig. en cola"}
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                  <details className="text-xs text-muted" open={!withinCustomerWindow}>
                    <summary className="cursor-pointer font-semibold hover:text-ink">
                      Plantilla Meta{templates.length ? ` (${templates.length})` : ""}
                      {!withinCustomerWindow ? " · requerida" : ""}
                    </summary>
                    <div className="mt-1.5 flex flex-col gap-1.5">
                      <div className="flex flex-wrap gap-1">
                        {templates.length > 0 ? (
                          <>
                            <select
                              aria-label="Plantilla aprobada"
                              value={templateKey}
                              onChange={(event) => setTemplateKey(event.target.value)}
                              className={cx(ctrl, "min-w-[12rem] flex-1")}
                            >
                              {templates.map((item) => (
                                <option
                                  key={`${item.name}-${item.language}`}
                                  value={`${item.name}::${item.language}`}
                                >
                                  {item.name} · {item.language}
                                  {item.category ? ` · ${item.category}` : ""}
                                </option>
                              ))}
                            </select>
                            <input type="hidden" name="templateName" value={selectedTemplate?.name || ""} />
                            <input
                              type="hidden"
                              name="language"
                              value={selectedTemplate?.language || "es"}
                            />
                          </>
                        ) : (
                          <>
                            <input name="templateName" placeholder="Nombre" className={cx(ctrl, "w-[8rem]")} />
                            <input name="language" defaultValue="es" className={cx(ctrl, "w-[4.5rem]")} />
                          </>
                        )}
                        <input type="hidden" name="templateValues" value={templateValuesJoined} />
                        <button type="submit" name="mode" value="template" disabled={sending} className={btn}>
                          Enviar plantilla
                        </button>
                      </div>
                      {selectedTemplate?.body ? (
                        <p className="text-[11px] leading-4 text-muted">{selectedTemplate.body}</p>
                      ) : null}
                      {templatePositions.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {templatePositions.map((position) => (
                            <label key={position} className="grid gap-0.5">
                              <span className="text-[10px] font-bold tracking-wide text-muted uppercase">
                                {`{{${position}}}`}
                              </span>
                              <input
                                value={templateVarValues[String(position)] || ""}
                                onChange={(event) =>
                                  setTemplateVarValues((prev) => ({
                                    ...prev,
                                    [String(position)]: event.target.value,
                                  }))
                                }
                                placeholder={position === 1 ? "Nombre" : `Valor ${position}`}
                                className={cx(ctrl, "w-[8.5rem]")}
                                required
                              />
                            </label>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <p className="mt-1 text-[11px] text-muted">
                      {templates.length === 0
                        ? "Sin plantillas aprobadas. Créalas en Conexión → Plantillas."
                        : "Las plantillas en español aparecen primero. Si Meta aún revisa saludo_compruki, usa hello_world."}
                    </p>
                  </details>
                </form>
              </footer>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
