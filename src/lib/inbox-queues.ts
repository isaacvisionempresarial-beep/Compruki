/** Colas y filtros del Inbox (sin UI). */
import { phonesMatchLast10, type PhoneFollowupChip } from "@/lib/crm-contacts";
import { formatWindowLeft } from "@/lib/format";
import {
  isCrmNavFilter,
  sortConversationsByCrm,
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export type InboxFilterBadgeCountsLike = {
  mine: number;
  unassigned: number;
  unread: number;
  awaiting: number;
  urgent: number;
  template: number;
  bot: number;
  crm: number;
  overdue: number;
  crmhigh: number;
  crmmine: number;
  crmtoday: number;
};

export function chipMatchesCrmFilter(
  chip: PhoneFollowupChip | undefined,
  prefer: InboxFilterId,
  userId: string,
) {
  if (!chip) return false;
  if (prefer === "overdue") return Boolean(chip.overdue);
  if (prefer === "crmhigh") return Boolean(chip.high);
  if (prefer === "crmmine") return chip.assignedTo === userId;
  if (prefer === "crmtoday") return Boolean(chip.dueToday);
  return true;
}

export function computeInboxFilterCounts(
  conversations: InboxConversation[],
  actorUserId: string,
  crmById: Record<string, PhoneFollowupChip>,
  filterBadges: InboxFilterBadgeCountsLike | null,
  now = Date.now(),
): Record<InboxFilterId, number> {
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
  } satisfies Record<InboxFilterId, number>;
  if (!filterBadges) return local;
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
  } satisfies Record<InboxFilterId, number>;
}

export function buildAwaitingQueue(conversations: InboxConversation[]) {
  return [...conversations]
    .filter((item) => item.lastDirection === "inbound" && item.status !== "closed")
    .sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || ""));
}

export function buildUrgentQueue(awaitingQueue: InboxConversation[], nowTick: number) {
  return awaitingQueue.filter((item) => {
    const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;
    return Boolean(left?.urgent && left.leftMs > 0);
  });
}

export function buildTemplateQueue(awaitingQueue: InboxConversation[], nowTick: number) {
  return awaitingQueue.filter((item) => {
    const left = item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;
    return Boolean(left && left.leftMs <= 0);
  });
}

export function buildCrmNavQueues(
  conversations: InboxConversation[],
  crmById: Record<string, PhoneFollowupChip>,
  actorUserId: string,
) {
  const crmQueue = sortConversationsByCrm(conversations, crmById);
  return {
    crmQueue,
    overdueQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.overdue)),
    crmHighQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.high)),
    crmMineQueue: crmQueue.filter((item) => crmById[item.id]?.assignedTo === actorUserId),
    crmTodayQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.dueToday)),
  };
}

export function pickNavQueue(
  filter: InboxFilterId,
  queues: {
    awaitingQueue: InboxConversation[];
    urgentQueue: InboxConversation[];
    templateQueue: InboxConversation[];
    crmQueue: InboxConversation[];
    overdueQueue: InboxConversation[];
    crmHighQueue: InboxConversation[];
    crmMineQueue: InboxConversation[];
    crmTodayQueue: InboxConversation[];
  },
) {
  const navIsCrm = isCrmNavFilter(filter);
  const replyQueue =
    filter === "urgent"
      ? queues.urgentQueue
      : filter === "template"
        ? queues.templateQueue
        : queues.awaitingQueue;
  const replyFilter: InboxFilterId =
    filter === "urgent" ? "urgent" : filter === "template" ? "template" : "awaiting";
  const crmNavQueue =
    filter === "overdue"
      ? queues.overdueQueue
      : filter === "crmhigh"
        ? queues.crmHighQueue
        : filter === "crmmine"
          ? queues.crmMineQueue
          : filter === "crmtoday"
            ? queues.crmTodayQueue
            : queues.crmQueue;
  const navQueue = navIsCrm ? crmNavQueue : replyQueue;
  return { navIsCrm, replyQueue, replyFilter, navQueue };
}

export function pickAdjacentInQueue(
  navQueue: InboxConversation[],
  activeId: string | null,
): { next: InboxConversation | null; prev: InboxConversation | null } {
  if (!navQueue.length) return { next: null, prev: null };
  const currentIndex = navQueue.findIndex((item) => item.id === activeId);
  if (currentIndex < 0) {
    return {
      next: navQueue[0] ?? null,
      prev: navQueue[navQueue.length - 1] ?? null,
    };
  }
  return {
    next: navQueue[(currentIndex + 1) % navQueue.length] ?? null,
    prev: navQueue[(currentIndex - 1 + navQueue.length) % navQueue.length] ?? null,
  };
}

export function filterVisibleConversations({
  conversations,
  filter,
  stageFilter,
  actorUserId,
  query,
  panelQuery,
  nowTick,
  crmById,
}: {
  conversations: InboxConversation[];
  filter: InboxFilterId;
  stageFilter: InboxStageFilter;
  actorUserId: string;
  query: string;
  panelQuery: string;
  nowTick: number;
  crmById: Record<string, PhoneFollowupChip>;
}) {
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
  return [...list].sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || ""));
}
