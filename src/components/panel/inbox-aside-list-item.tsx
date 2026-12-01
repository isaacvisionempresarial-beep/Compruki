"use client";

import { cx } from "@/lib/cx";
import { InboxAsideListItemBadges } from "@/components/panel/inbox-aside-list-item-badges";
import { InboxAsideListItemMeta } from "@/components/panel/inbox-aside-list-item-meta";
import { inboxAsideListItemDerived } from "@/components/panel/inbox-aside-list-item-derived";
import type { InboxAsideListItemProps } from "@/components/panel/inbox-aside-list-item-props";

export function InboxAsideListItem({
  item,
  activeId,
  crmChip,
  nowTick,
  openConversation,
  assigneeName,
}: InboxAsideListItemProps) {
  const { awaiting, windowLeft } = inboxAsideListItemDerived(item, nowTick);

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