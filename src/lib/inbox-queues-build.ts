import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { formatWindowLeft } from "@/lib/format";
import { sortConversationsByCrm } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function buildAwaitingQueue(conversations: InboxConversation[]) {
  return [...conversations]
    .filter((item) => item.lastDirection === "inbound" && item.status !== "closed")
    .sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || ""));
}

const windowLeft = (item: InboxConversation, nowTick: number) => (item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null);

export function buildUrgentQueue(awaitingQueue: InboxConversation[], nowTick: number) {
  return awaitingQueue.filter((item) => { const left = windowLeft(item, nowTick); return Boolean(left?.urgent && left.leftMs > 0); });
}

export function buildTemplateQueue(awaitingQueue: InboxConversation[], nowTick: number) {
  return awaitingQueue.filter((item) => { const left = windowLeft(item, nowTick); return Boolean(left && left.leftMs <= 0); });
}

export function buildCrmNavQueues(conversations: InboxConversation[], crmById: Record<string, PhoneFollowupChip>, actorUserId: string) {
  const crmQueue = sortConversationsByCrm(conversations, crmById);
  return {
    crmQueue,
    overdueQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.overdue)),
    crmHighQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.high)),
    crmMineQueue: crmQueue.filter((item) => crmById[item.id]?.assignedTo === actorUserId),
    crmTodayQueue: crmQueue.filter((item) => Boolean(crmById[item.id]?.dueToday)),
  };
}
