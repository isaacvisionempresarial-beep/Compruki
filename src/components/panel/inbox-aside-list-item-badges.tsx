import { cx } from "@/lib/cx";
import { formatRelativeShort } from "@/lib/format";
import { InboxAsideListItemCrmBadge } from "@/components/panel/inbox-aside-list-item-badges-crm";
import type { InboxAsideListItemBadgesProps } from "@/components/panel/inbox-aside-list-item-badges-props";

export function InboxAsideListItemBadges({
  item,
  activeId,
  crmChip,
  nowTick,
  awaiting,
  windowLeft,
}: InboxAsideListItemBadgesProps) {
  return (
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
      {crmChip ? <InboxAsideListItemCrmBadge crmChip={crmChip} /> : null}
      {awaiting && item.id !== activeId ? (
        <span
          className={cx(
            "rounded-[4px] px-1 text-[9px] font-bold",
            windowLeft?.urgent ? "bg-danger-tint text-danger" : "bg-warning-tint text-warning",
          )}
          title={windowLeft ? `Ventana 24 h: ${windowLeft.label}` : "Por responder"}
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
        <span className="text-[9px] font-semibold text-muted tabular-nums" title={item.lastMessageAt}>
          {formatRelativeShort(item.lastMessageAt, nowTick)}
        </span>
      ) : null}
    </span>
  );
}