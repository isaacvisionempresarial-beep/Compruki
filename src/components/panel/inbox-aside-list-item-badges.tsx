import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { formatRelativeShort } from "@/lib/format";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxAsideListItemBadges({
  item,
  activeId,
  crmChip,
  nowTick,
  awaiting,
  windowLeft,
}: {
  item: InboxConversation;
  activeId: string | null;
  crmChip: PhoneFollowupChip | undefined;
  nowTick: number;
  awaiting: boolean;
  windowLeft: { label: string; urgent: boolean } | null;
}) {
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
          {crmChip.overdue ? "vencido" : crmChip.dueToday ? "hoy" : crmChip.high ? "alta" : "CRM"}
        </span>
      ) : null}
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