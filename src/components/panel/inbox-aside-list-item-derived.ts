import { cx } from "@/lib/cx";
import { formatWindowLeft } from "@/lib/format";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function inboxAsideListItemDerived(item: InboxConversation, nowTick: number) {
  const awaiting = item.lastDirection === "inbound" && item.status !== "closed";
  const windowLeft =
    awaiting && item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;
  return { awaiting, windowLeft };
}

export function inboxAsideListItemButtonClassName(
  itemId: string,
  activeId: string | null | undefined,
  awaiting: boolean,
  windowLeft: ReturnType<typeof formatWindowLeft> | null,
): string {
  return cx(
    "w-full border-l-2 px-2.5 py-1.5 text-left hover:bg-subtle",
    itemId === activeId
      ? "border-l-accent bg-accent-tint/45"
      : awaiting
        ? windowLeft?.urgent
          ? "border-l-danger bg-danger-tint/30"
          : "border-l-warning bg-warning-tint/40"
        : "border-l-transparent",
  );
}