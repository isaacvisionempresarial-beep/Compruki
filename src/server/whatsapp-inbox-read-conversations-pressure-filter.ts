import { CUSTOMER_WINDOW_MS } from "@/server/whatsapp-inbox-core";
import type { InboxPressureFilter } from "@/server/whatsapp-inbox-read-counts";

export { applyPressurePredicates } from "@/server/whatsapp-inbox-read-conversations-pressure-apply";

const URGENT_WINDOW_LEFT_MS = 2 * 60 * 60 * 1000;

export function pressureWindowBounds(now: number) {
  return {
    windowClosedAt: new Date(now - CUSTOMER_WINDOW_MS).toISOString(),
    urgentBefore: new Date(now - (CUSTOMER_WINDOW_MS - URGENT_WINDOW_LEFT_MS)).toISOString(),
  };
}

export function pressureAscending(filter: InboxPressureFilter) {
  return filter === "awaiting" || filter === "urgent" || filter === "template" || filter === "bot";
}
