import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { CustomerWindow } from "@/components/panel/use-inbox-thread-composer-types";

export function buildCustomerWindow(messages: InboxMessage[], nowTick: number): CustomerWindow {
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
}
