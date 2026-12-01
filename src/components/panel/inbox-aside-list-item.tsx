"use client";

import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { formatWindowLeft } from "@/lib/format";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { InboxAsideListItemBadges } from "@/components/panel/inbox-aside-list-item-badges";
import { InboxAsideListItemMeta } from "@/components/panel/inbox-aside-list-item-meta";

export function InboxAsideListItem({
  item,
  activeId,
  crmChip,
  nowTick,
  openConversation,
  assigneeName,
}: {
  item: InboxConversation;
  activeId: string | null;
  crmChip: PhoneFollowupChip | undefined;
  nowTick: number;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
  assigneeName: (userId: string) => string;
}) {
  const awaiting = item.lastDirection === "inbound" && item.status !== "closed";
  const windowLeft =
    awaiting && item.lastMessageAt ? formatWindowLeft(item.lastMessageAt, nowTick) : null;

  return (
    <li className="border-b border-line/80 last:border-0">
      <button
        type="button"
        title={!item.assignedTo ? "Abrir y asignarme si está libre" : "Abrir conversación"}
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
          <InboxAsideListItemBadges
            item={item}
            activeId={activeId}
            crmChip={crmChip}
            nowTick={nowTick}
            awaiting={awaiting}
            windowLeft={windowLeft}
          />
        </div>
        <InboxAsideListItemMeta item={item} crmChip={crmChip} assigneeName={assigneeName} />
      </button>
    </li>
  );
}
