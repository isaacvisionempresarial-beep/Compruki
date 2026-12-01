import { formatWindowLeft } from "@/lib/format";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export { buildCrmNavQueues } from "@/lib/inbox-queues-build-crm";

export function buildAwaitingQueue(conversations: InboxConversation[]) {
  return [...conversations].filter((item) => item.lastDirection === "inbound" && item.status !== "closed").sort((a, b) => (a.lastMessageAt || "").localeCompare(b.lastMessageAt || ""));
}

const windowLeft = (item: InboxConversation, nowTick: number) => (item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null);

export function buildUrgentQueue(awaitingQueue: InboxConversation[], nowTick: number) {
  return awaitingQueue.filter((item) => { const left = windowLeft(item, nowTick); return Boolean(left?.urgent && left.leftMs > 0); });
}

export function buildTemplateQueue(awaitingQueue: InboxConversation[], nowTick: number) {
  return awaitingQueue.filter((item) => { const left = windowLeft(item, nowTick); return Boolean(left && left.leftMs <= 0); });
}
